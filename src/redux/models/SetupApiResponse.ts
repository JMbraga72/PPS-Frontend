export interface SetupApiResponse {
  AllowOrigins: string[];
  NumberOfPlugins: number;
  PluginList: Plugin[];
}

export interface Plugin {
  PluginDescription: string;
  PluginHost: string;
  PluginKeys: PluginKey;
  PluginTitle: string;
  PluginType: string;
}

export interface PluginKey {
  orch_config_id: string;
  orch_config_key: string;
}
