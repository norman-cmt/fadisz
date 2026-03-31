const LAMBDA_URL = "https://3yvknv234os5hfd34t4amcccwy0brevx.lambda-url.eu-west-1.on.aws"

async function getUploadURL(contentType) {
    const response = await fetch(LAMBDA_URL, {
        method: 'POST',
        body: JSON.stringify({
            contentType: contentType
        })
    });
    return response.json();
}

export default async function upload(blob) {
    const mimeType = blob.type.split(";")[0];
    const { uploadUrl, fileUrl } = await getUploadURL(mimeType);

    const fetchRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
            'Content-Type': mimeType
        },
        body: blob
    });

    console.log(fetchRes);
    console.log(fileUrl);
}