import { OpenAIModel, OpenAIModelID, OpenAIModels } from '@/types/openai';
import { GROQ_API_HOST } from '@/utils/app/const';

export const config = {
  runtime: 'edge',
};

const handler = async (req: Request): Promise<Response> => {
  const configuredModels: OpenAIModel[] = Object.values(OpenAIModels);

  try {
    const { key } = (await req.json()) as {
      key: string;
    };

    const apiKey = key || process.env.GROQ_API_KEY;

    if (!apiKey) {
      return new Response(JSON.stringify(configuredModels), { status: 200 });
    }

    const response = await fetch(`${GROQ_API_HOST}/v1/models`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        ...(process.env.GROQ_ORGANIZATION && {
          'GROQ-Organization': process.env.GROQ_ORGANIZATION,
        })
      },
    });

    if (response.status !== 200) {
      console.error(
        `Groq API returned an error ${
          response.status
        }: ${await response.text()}`,
      );
      return new Response(JSON.stringify(configuredModels), { status: 200 });
    }

    const json = await response.json();

    const models: OpenAIModel[] = json.data
      .map((model: any) => {
        for (const [key, value] of Object.entries(OpenAIModelID)) {
          if (value === model.id) {
            return {
              id: model.id,
              name: OpenAIModels[value].name,
            };
          }
        }
      })
      .filter(Boolean);

    return new Response(
      JSON.stringify(models.length > 0 ? models : configuredModels),
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify(configuredModels), { status: 200 });
  }
};

export default handler;
