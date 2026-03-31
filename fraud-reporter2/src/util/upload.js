const LAMBDA_URL = "https://46e53souisok6pbfqewbynrxt40blhzh.lambda-url.eu-west-1.on.aws"

async function getUploadURL(contentType, directory, fileName=null) {
    const params = {
        contentType: contentType,
        directory: directory
    };
    if (fileName) {
        params["filename"] = fileName;
    }
    const response = await fetch(LAMBDA_URL, {
        method: 'POST',
        body: JSON.stringify(params)
    });
    return response.json();
}

export default async function upload(blob, directory, fileName=null) {
    const mimeType = blob.type.split(";")[0];
    const {
        uploadUrl,
        fileUrl
    } = await getUploadURL(
        mimeType,
        directory,
        fileName
    );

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