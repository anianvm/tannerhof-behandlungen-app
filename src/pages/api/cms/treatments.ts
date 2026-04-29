import type { APIRoute } from 'astro';
import { WebflowClient } from 'webflow-api';

const collectionId = '69f2202fa5072aeb78282625'; // Behandlungen collection

export const GET: APIRoute = async ({ locals }) => {
  const token = locals?.runtime?.env?.WEBFLOW_CMS_SITE_API_TOKEN || import.meta.env.WEBFLOW_CMS_SITE_API_TOKEN;
  if (!token) return new Response('Missing token', { status: 500 });

  const baseUrl = locals?.runtime?.env?.WEBFLOW_API_HOST || import.meta.env.WEBFLOW_API_HOST;
  const client = new WebflowClient({
    accessToken: token,
    ...(baseUrl && { baseUrl })
  });

  try {
    const res = await client.collections.items.listItemsLive(collectionId, {
      limit: 100
    });
    return new Response(JSON.stringify(res), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('CMS fetch error:', error);
    return new Response('Upstream error', { status: 502 });
  }
};

