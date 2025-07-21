import { ClientConfigState } from "../slices/clientConfigSlice";

export interface ClientConfigPayload {
  type: string;
  payload: ClientConfigState;
}
