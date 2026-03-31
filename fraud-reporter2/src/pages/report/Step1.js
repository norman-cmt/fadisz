import React, {useState} from "react";

import PrimaryButton from "../../common/PrimaryButton";
import UploadBlock from "./UploadBlock";

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const VideoUploadBlock = ({ onFileAdded, shouldUpload, onUploadComplete }) => {

  const getVideoDuration = async file => {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const video = document.createElement("video");
      video.preload = "metadata";
      video.src = url;

      video.onloadedmetadata = () => {
        if (!isFinite(video.duration)) {
          resolve("??:??");
        }
        const durationTxt = formatTime(video.duration);
        URL.revokeObjectURL(url);
        resolve(durationTxt);
      };
    });
  }

  const getVideoName = async file => {
      return file.name;
  }

  return (
    <UploadBlock
        text={"Videó"}
        mimeTypes={[
          "video/mp4", ".mp4",
          "video/webm", ".webm",
          "video/ogg", ".ogv",
          "video/quicktime", ".mov",
          "video/x-msvideo", ".avi",
          "video/x-matroska", ".mkv",
          "video/mpeg", ".mpeg"
        ]}
        asyncNameExtractor={getVideoName}
        asyncSizeExtractor={getVideoDuration}
        onUploadComplete={onUploadComplete}
        shouldUpload={shouldUpload}
        onFileAdded={onFileAdded}
    />
  );
}

const ImageUploadBlock = ({ onFileAdded, shouldUpload, onUploadComplete }) => {

    const getImageSize = async file => {
      const sizeInMB = file.size / (1024 * 1024);

      if (sizeInMB < 1) {
        return `${(sizeInMB * 1024).toFixed(0)} KB`;
      }

      return `${sizeInMB.toFixed(2)} MB`;
    }

    const getImageName = async file => {
      return file.name;
    }

    return (
        <UploadBlock
            text={"Fotó"}
            mimeTypes={[
              "image/jpeg", ".jpg", ".jpeg",
              "image/png", ".png",
              "image/webp", ".webp",
              "image/gif", ".gif",
              "image/bmp", ".bmp",
              "image/tiff", ".tiff",
              "image/heic", ".heic",
              "image/heif", ".heif"
            ]}
            asyncNameExtractor={getImageName}
            asyncSizeExtractor={getImageSize}
            onUploadComplete={onUploadComplete}
            shouldUpload={shouldUpload}
            onFileAdded={onFileAdded}
        />
    );
}


const AudioUploadBlock = ({ onFileAdded, shouldUpload, onUploadComplete }) => {
  const getAudioDuration = file => {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const audio = document.createElement("audio");

      audio.preload = "metadata";
      audio.src = url;

      audio.onloadedmetadata = () => {
        URL.revokeObjectURL(url);
        resolve(formatTime(audio.duration));
      };

      audio.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Failed to load audio metadata"));
      };
    });
  }

  const getAudioName = async file => {
    return file.name;
  }

  return (
      <UploadBlock
          text={"Audio"}
          mimeTypes={[
            ".mp3",
            ".wav",
            ".ogg",
            ".aac",
            ".flac",
            ".m4a",
            ".wma"
          ]}
          asyncNameExtractor={getAudioName}
          asyncSizeExtractor={getAudioDuration}
          onUploadComplete={onUploadComplete}
          shouldUpload={shouldUpload}
          onFileAdded={onFileAdded}
      />
  );
}

export default function Step1({onStepDone}) {
  const [shouldUpload, setShouldUpload] = useState(false);
  const [uploadDisabled, setUploadDisabled] = useState(true);
  const [videoUploadFinished, setVideoUploadFinished] = useState(false);
  const [audioUploadFinished, setAudioUploadFinished] = useState(false);
  const [imageUploadFinished, setImageUploadFinished] = useState(false);

  const handleUploadClick = () => {
    setShouldUpload(true);
  }

  return (
    <React.Fragment>
      <VideoUploadBlock
        shouldUpload={shouldUpload}
        onFileAdded={()=>setUploadDisabled(false)}
        onUploadComplete={()=>setVideoUploadFinished(true)}
      />
      <ImageUploadBlock
        shouldUpload={shouldUpload}
        onFileAdded={()=>setUploadDisabled(false)}
        onUploadComplete={()=>setImageUploadFinished(true)}
      />
      <AudioUploadBlock
        shouldUpload={shouldUpload}
        onFileAdded={()=>setUploadDisabled(false)}
        onUploadComplete={()=>setAudioUploadFinished(true)}
      />
      <PrimaryButton handleClick={handleUploadClick} disabled={uploadDisabled||shouldUpload}>
        Feltöltés
      </PrimaryButton>
      <PrimaryButton
        handleClick={onStepDone}
        disabled={!(
          videoUploadFinished &&
          imageUploadFinished &&
          audioUploadFinished
        )}
      >
        Továbblépés
      </PrimaryButton>
    </React.Fragment>
  );
}