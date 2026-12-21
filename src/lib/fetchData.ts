interface Filters {
  search: string;
  category: string;
  urgency: string;
}
interface HelpRequestDocument {
  fileId: string;
  name: string;
  type: string;
  url?: string;
}
interface DonationData {
  name: string;
  category: string;
  purpose: string;
  amount: number;
  email: string;
  phone: string;
}

export const getRequests = async (filters?: Filters) => {
  const params = new URLSearchParams();

  if (filters?.search) params.append("search", filters.search);
  if (filters?.category) params.append("category", filters.category);
  if (filters?.urgency) params.append("urgency", filters.urgency);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/helpRequests?${params.toString()}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch help requests");
  }

  return res.json();
};

export const getUsers = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/user`);
  const data = await res.json();
  return data;
}

export const getCategories = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/helpCategories`);
  const data = await res.json();
  return data;
}
export const getRequestById = async (id: string) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/helpRequests/${id}`);
  const data = await res.json();
  return {
    ...data,
    documents: data.documents?.map((doc: HelpRequestDocument) => ({
      ...doc,
      url: `${process.env.NEXT_PUBLIC_SERVER_URL}/files/${doc.fileId}`,
    })),
  };
}
export const getMyRequests = async (userId: string) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/helpRequests/user/${userId}`
  );

  return res.json();
};
export const updateHelpRequest = async (id: string, data: object) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/helpRequests/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  return res;
};

export const deleteHelpRequest = async (id: string) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/helpRequests/${id}`,
    {
      method: "DELETE",
    }
  );

  return res;
};

export const createDonation = async (donationData: DonationData) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/donations`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(donationData),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create donation");
  }

  return data;
};

export const getDonations = async (email: string) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/donations/${email}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch donations");
  }

  return res.json();
};
export const getPayments = async (email: string) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/payments/${encodeURIComponent(email)}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch payment history");
  }

  return res.json();
};
export const getRoles = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/roles`);
  return res.json();
};
export const getCampaigns = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/campaigns`);
  if (!res.ok) {
    throw new Error("Failed to fetch campaigns");
  }
  return res.json();
};
export const getCampaignById = async (id: string) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/campaigns/${id}`
  );

  if (!res.ok) {
    throw new Error("Campaign not found");
  }

  return res.json();
};

export const getAllDonations = async () => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/donations`
    );

    if (!res.ok) {
        throw new Error("Failed to fetch donations");
    }

    const data = await res.json();
    return data.donations;
};

export const getDonationHistory = async () => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/donationHistory`
    );

    if (!res.ok) {
        throw new Error("Failed to fetch donation history");
    }

    return await res.json();
};

export const getMyDonationHistory = async (userId: string) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/myDonationHistory/${userId}`
    );

    if (!res.ok) {
        throw new Error("Failed to fetch donation history");
    }

    return await res.json();
};

export const getStats = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/stats`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch statistics");
  }

  return res.json();
};