import { DocumentTag } from "../../models/DocumentTag";

export default interface AddNewTagPayload {
  type: string;
  payload: DocumentTag;
}
