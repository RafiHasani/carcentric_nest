export default class UploadFileResponseModel {
  fileName: string;
  fileKey: string;
  uploadUrl: string;

  constructor(fileName: string, fileKey: string, uploadUrl: string) {
    this.fileName = fileName;
    this.fileKey = fileKey;
    this.uploadUrl = uploadUrl;
  }
}
