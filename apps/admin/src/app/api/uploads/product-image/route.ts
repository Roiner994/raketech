import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  getServerAllowedAdminEmails,
  isAllowedAdminEmail,
} from "@/lib/adminAuth";
import {
  MAX_PRODUCT_IMAGE_BYTES,
  validateProductImageBuffer,
} from "@/lib/r2/imageValidation";
import { uploadToR2 } from "@/lib/r2/upload";
import { verifyFirebaseIdToken } from "@/lib/verifyFirebaseIdToken";

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization") || "";
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match?.[1]) {
      return NextResponse.json(
        { error: "Missing Authorization bearer token" },
        { status: 401 }
      );
    }

    const user = await verifyFirebaseIdToken(match[1]);
    const allowedAdmins = getServerAllowedAdminEmails();
    if (!isAllowedAdminEmail(user.email, allowedAdmins)) {
      return NextResponse.json(
        { error: "Forbidden: account does not have admin permissions" },
        { status: 403 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Missing file" }, { status: 400 });
    }

    if (file.size <= 0) {
      return NextResponse.json({ error: "Empty file" }, { status: 400 });
    }

    if (file.size > MAX_PRODUCT_IMAGE_BYTES) {
      return NextResponse.json(
        { error: "File too large (max 8MB)" },
        { status: 400 }
      );
    }

    const body = Buffer.from(await file.arrayBuffer());
    const validation = validateProductImageBuffer({
      buffer: body,
      declaredType: file.type,
      fileName: file.name,
    });

    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const uniqueId = crypto.randomUUID().slice(0, 8);
    const key = `products/${Date.now()}_${uniqueId}_${validation.safeName}`;
    const url = await uploadToR2({
      key,
      body,
      contentType: validation.contentType,
    });

    return NextResponse.json({ url });
  } catch (error) {
    console.error("Product image upload failed", error);
    const message = error instanceof Error ? error.message : "Upload failed";
    const authFailed =
      /invalid firebase|invalid_id_token|missing authorization|token/i.test(
        message
      );

    if (authFailed) {
      return NextResponse.json(
        { error: "Invalid or expired authentication token" },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: "No se pudo subir la imagen. Inténtalo de nuevo." },
      { status: 500 }
    );
  }
}
