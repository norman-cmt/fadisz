export const getFolderName = (sessionID, userHash) => {
  return `${sessionID}_${userHash}`;
}