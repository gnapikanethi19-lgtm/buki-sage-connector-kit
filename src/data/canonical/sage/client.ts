
const SAGE_API_BASE_URL =
  "https://api.accounting.sage.com/v3.1/";

export interface SageClientConfig {
  accessToken: string;
  businessId: string;
}

export class SageClient {
  private accessToken: string;
  private businessId: string;

  constructor(config: SageClientConfig) {
    this.accessToken = config.accessToken;
    this.businessId = config.businessId;
  }

  // ADD THE NEW METHOD BELOW THE CONSTRUCTOR

  async getAll<T>(endpoint: string): Promise<T[]> {
    const allRecords: T[] = [];
    let nextPage: string | null = endpoint;

    while (nextPage) {
      const response: {
  $items?: T[];
  $next?: string | null;
} = await this.get<{
  $items?: T[];
  $next?: string | null;
}>(nextPage);

      allRecords.push(...(response.$items ?? []));
      nextPage = response.$next ?? null;
    }

    return allRecords;
  }


  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(
      `${SAGE_API_BASE_URL}${endpoint}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          "X-Business": this.businessId,
          Accept: "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `Sage API error: ${response.status} ${response.statusText}`
      );
    }

    return (await response.json()) as T;
  }
}

