
import "dotenv/config";
import { randomUUID } from "node:crypto";

let pendingState: string | null = null;

const SAGE_AUTH_URL =
  "https://www.sageone.com/oauth2/auth/central";

export function getSageAuthorizationUrl(): string {
  const clientId = process.env.SAGE_CLIENT_ID;
  const callbackUrl = process.env.SAGE_CALLBACK_URL;

  if (!clientId || !callbackUrl) {
    throw new Error("Missing Sage OAuth environment variables");
  }

  pendingState = randomUUID();

  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: callbackUrl,
    scope: "full_access",
    filter: "apiv3.1",
    state: pendingState,
  });

  return `${SAGE_AUTH_URL}?${params.toString()}`;
}

export function verifySageState(returnedState: string): boolean {
  if (!pendingState || returnedState !== pendingState) {
    return false;
  }

  pendingState = null;
  return true;
}

export interface SageTokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export async function exchangeSageCode(
  code: string
): Promise<SageTokenResponse> {
  const clientId = process.env.SAGE_CLIENT_ID;
  const clientSecret = process.env.SAGE_CLIENT_SECRET;
  const callbackUrl = process.env.SAGE_CALLBACK_URL;

  if (!clientId || !clientSecret || !callbackUrl) {
    throw new Error("Missing Sage OAuth environment variables");
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    code,
    grant_type: "authorization_code",
    redirect_uri: callbackUrl,
  });

  const response = await fetch(
    "https://oauth.accounting.sage.com/token",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body,
    }
  );

  if (!response.ok) {
    throw new Error(
      `Sage token request failed: ${response.status} ${response.statusText}`
    );
  }

  return (await response.json()) as SageTokenResponse;
}
export async function refreshSageToken(
  refreshToken: string
): Promise<SageTokenResponse> {
  const clientId = process.env.SAGE_CLIENT_ID;
  const clientSecret = process.env.SAGE_CLIENT_SECRET;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("Missing Sage refresh credentials");
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: "refresh_token",
    refresh_token: refreshToken,
  });

  const response = await fetch(
    "https://oauth.accounting.sage.com/token",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body,
    }
  );

  if (!response.ok) {
    throw new Error(
      `Sage token refresh failed: ${response.status} ${response.statusText}`
    );
  }

  return (await response.json()) as SageTokenResponse;
}