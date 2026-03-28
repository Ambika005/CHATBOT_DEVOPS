export interface OpenAIModel {
  id: string;
  name: string;
  maxLength: number; // maximum length of a message
  tokenLimit: number;
}

export enum OpenAIModelID {
  LLAMA_3_3_70B = 'llama-3.3-70b-versatile',
  MIXTRAL_8X7B = 'mixtral-8x7b-32768',
}

// in case the `DEFAULT_MODEL` environment variable is not set or set to an unsupported model
export const fallbackModelID = OpenAIModelID.MIXTRAL_8X7B;

export const OpenAIModels: Record<OpenAIModelID, OpenAIModel> = {
  [OpenAIModelID.LLAMA_3_3_70B]: {
    id: OpenAIModelID.LLAMA_3_3_70B,
    name: 'LLaMA 3.3 70B',
    maxLength: 12000,
    tokenLimit: 32768,
  },
  [OpenAIModelID.MIXTRAL_8X7B]: {
    id: OpenAIModelID.MIXTRAL_8X7B,
    name: 'Mixtral 8x7B',
    maxLength: 24000,
    tokenLimit: 32768,
  },
};
