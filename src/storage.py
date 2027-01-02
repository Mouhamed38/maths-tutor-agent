import io
import os
import secrets
import boto3
from botocore.client import Config


def r2_enabled():
    keys = ("R2_ENDPOINT_URL", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET_NAME")
    return all(os.environ.get(k) for k in keys)


def _client():
    return boto3.client(
        "s3",
        endpoint_url=os.environ["R2_ENDPOINT_URL"],
        aws_access_key_id=os.environ["R2_ACCESS_KEY_ID"],
        aws_secret_access_key=os.environ["R2_SECRET_ACCESS_KEY"],
        region_name="auto",
        config=Config(signature_version="s3v4"),
    )


def save_photo(file_storage, filename, local_folder):
    if r2_enabled():
        _client().upload_fileobj(
            file_storage.stream,
            os.environ["R2_BUCKET_NAME"],
            filename,
            ExtraArgs={"ContentType": file_storage.mimetype},
        )
    else:
        file_storage.save(os.path.join(local_folder, filename))


def photo_url(filename, expires=3600):
    if r2_enabled():
        return _client().generate_presigned_url(
            "get_object",
            Params={"Bucket": os.environ["R2_BUCKET_NAME"], "Key": filename},
            ExpiresIn=expires,
        )
    return f"/static/uploads/{filename}"


def save_bytes(data, filename, content_type, local_folder):
    """Comme save_photo, mais pour des octets déjà en mémoire (ex. calque d'annotations PNG)."""
    if r2_enabled():
        _client().upload_fileobj(
            io.BytesIO(data),
            os.environ["R2_BUCKET_NAME"],
            filename,
            ExtraArgs={"ContentType": content_type},
        )
    else:
        with open(os.path.join(local_folder, filename), "wb") as f:
            f.write(data)


SIGNATURES = ((b"\xff\xd8\xff", "jpg", "image/jpeg"), (b"\x89PNG\r\n\x1a\n", "png", "image/png"), (b"GIF8", "gif", "image/gif"))


def save_image(fichier, prefixe, local_folder):
    """Enregistre une image envoyée par un formulaire sous un nom impossible à deviner.
    None s'il n'y a pas d'image ; ValueError si le fichier n'en est pas une."""
    if fichier is None or not fichier.filename:
        return None
    data = fichier.read()
    forme = next(((ext, t) for debut, ext, t in SIGNATURES if data.startswith(debut)), None)
    if forme is None and data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        forme = ("webp", "image/webp")
    if forme is None:
        raise ValueError("format d'image inconnu")
    nom = f"{prefixe}_{secrets.token_hex(12)}.{forme[0]}"
    save_bytes(data, nom, forme[1], local_folder)
    return nom
