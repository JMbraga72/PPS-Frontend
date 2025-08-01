import { getFormattedTimestamp } from "./pages/homePage/helpers/document-page-helper-functions";
import { MessageBody } from "./models/MessageBody";
import { DocumentsSliceState } from "./redux/slices/documentsApiSlice";
import { SetupApiState } from "./redux/slices/setupApiSlice";
import { ClientConfigState } from "./redux/slices/clientConfigSlice";
import { AccountInfo } from "@azure/msal-browser";

export interface PreparedMessageBody {
  url: string;
  body: MessageBody;
}

export const getPreparedMessageBody = (
  documentsApi: DocumentsSliceState,
  setupApi: SetupApiState,
  clientConfig: ClientConfigState,
  account: AccountInfo,
): PreparedMessageBody | undefined => {
  const sessionId = documentsApi.data?.id;
  const token = account.idToken;
  const pluginList = setupApi.data?.PluginList ?? [];
  const url = clientConfig.data.messageApi;

  if (!sessionId || !token || pluginList.length === 0 || !url) {
    return undefined;
  }

  const plugin = pluginList[0];

  return {
    url,
    body: {
      session_id: sessionId,
      token,
      timestamp: getFormattedTimestamp(),
      orch_config_id: plugin.PluginKeys.orch_config_id,
      orch_config_key: plugin.PluginKeys.orch_config_key,
    },
  };
};
