import React, {useRef, useState, useEffect, useCallback, useContext} from "react";
import {Box, Button, Stack, Typography} from "@mui/material";

import upload from "../../util/upload";
import { getFolderName } from "../../util/getFolderName";
import { SessionIDContext } from "../../context/SessionIDContext";
import { UserHashContext } from "../../context/UserHashContext";

function PickerButton({ mimeTypes, onFileReady, disabled, children }) {
  const inputRef = useRef(null);

  const handleClick = (e) => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  const handleChange = async event => {
    const file = event.target.files?.[0];
    if (file) {
      await onFileReady(file)
    }
  };

  return (
    <React.Fragment>
      <input
        type="file"
        accept={mimeTypes.join(",")}
        style={{ display: "none" }}
        ref={inputRef}
        onChange={handleChange}
      />
      <Button
        variant="contained"
        size="large"
        color="secondary"
        fullWidth
        disabled={disabled}
        onClick={handleClick}
        sx={{
            maxWidth: "80%",
            height: 50
        }}
      >
        {children}
      </Button>
    </React.Fragment>
  );
}

const UploadItem = ({size, progress, children}) => {
    return (
      <Box
        sx={{
          position: "relative",
          borderRadius: "8px",
          overflow: "hidden",
          border: "1px solid #ddd",
          height: 25,
          width: "100%",
          color: "#000000",
          background: `linear-gradient(
            to right,
            #58B379 ${progress}%,
            #CCCCCC ${progress}%
          )`,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: "0.9rem",
              fontWeight: 500,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              maxWidth: "70%",
            }}
          >
            {children}
          </Typography>

          <Typography sx={{ fontSize: "0.85rem", opacity: 0.7 }}>
            {size}
          </Typography>
        </Box>
      </Box>
    );
}

export default function UploadBlock({
    text,
    mimeTypes,
    asyncNameExtractor,
    asyncSizeExtractor,
    shouldUpload,
    onFileAdded,
    onUploadComplete
}) {
    const sessionID = useContext(SessionIDContext);
    const userHash = useContext(UserHashContext);

    const [items, setItems] = useState([]);
    const [names, setNames] = useState([]);
    const [sizes, setSizes] = useState([]);

    const [
      itemIndexToUpload,
      setItemIndexToUpload
    ] = useState(0);

    const handleFileReady = async file => {
        console.log("Processing", file);

        setItems([...items, file]);
        onFileAdded();

        asyncNameExtractor(file).then(
          value => setNames([...names, value]),
          failed => setNames([...names, null])
        );

        asyncSizeExtractor(file).then(
          value => setSizes([...sizes, value]),
          failed => setSizes([...sizes, null])
        );
    }

    const uploadItem = useCallback(async index => {
      await upload(items[index], getFolderName(sessionID, userHash));
      setItemIndexToUpload(itemIndexToUpload+1);
    }, [
      items,
      setItemIndexToUpload,
      itemIndexToUpload,
      sessionID,
      userHash
    ]);

    useEffect(() => {
      if (!shouldUpload) return;
      if (itemIndexToUpload >= items.length) {
        onUploadComplete();
        return;
      }
      uploadItem(itemIndexToUpload);
    }, [
      items,
      uploadItem,
      itemIndexToUpload,
      shouldUpload,
      onUploadComplete
    ]);

    const disabled =
      items.length !== names.length ||
      items.length !== sizes.length ||
      shouldUpload;

    const getProgress = index => {
      if (!shouldUpload) return 0;
      if (index < itemIndexToUpload) return 100;
      if (index === itemIndexToUpload) return 0;
      return 0;
    }

    return (
        <React.Fragment>
            <PickerButton
                mimeTypes={mimeTypes}
                onFileReady={handleFileReady}
                disabled={disabled}
            >
                {text}
            </PickerButton>
            <Stack spacing={2} mt={0} sx={{ width: "80%" }}>
                {items.map((item, index) => (
                    <UploadItem
                        key={index}
                        size={(names[index] && sizes[index]) ? sizes[index] : ""}
                        progress={getProgress(index)}
                    >
                        {(names[index] && sizes[index]) ? names[index] : "Feldolgozás..." }
                    </UploadItem>
                ))}
            </Stack>
        </React.Fragment>
    );
}
