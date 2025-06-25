import { DocumentTag } from "../../../../models/DocumentTag";
import areTagsEqual from "../areTagsEqual";

test("selected tags and document tags should be the same", () => {
  const documentTags: DocumentTag[] = [
    {
      id: "d177ffd6-b70f-4225-ad74-7e20967ac3e8",
      tenantId: "",
      name: "AI_Applications",
      description: "Use of AI in summarizing and data extraction",
      timestamp: "2025-06-24 13:15:09",
      rid: "ybsGAJCIXnBlBQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBlBQAAAAAAAA==/",
      eTag: "510019ef-0000-0e00-0000-685a96ca0000",
      attachments: "attachments/",
      ts: 1750767306,
    },
    {
      id: "300bb161-ff8e-4fce-82df-5bcc08a092fb",
      tenantId: "",
      name: "Adaptability",
      description:
        "The ability to adjust to new conditions and changes in the workplace",
      timestamp: "2025-06-24 13:14:28",
      rid: "ybsGAJCIXnBNBQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBNBQAAAAAAAA==/",
      eTag: "5100feec-0000-0e00-0000-685a96a10000",
      attachments: "attachments/",
      ts: 1750767265,
    },
  ];

  const selectedTags: DocumentTag[] = [
    {
      id: "d177ffd6-b70f-4225-ad74-7e20967ac3e8",
      tenantId: "",
      name: "AI_Applications",
      description: "Use of AI in summarizing and data extraction",
      timestamp: "2025-06-24 13:15:09",
      rid: "ybsGAJCIXnBlBQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBlBQAAAAAAAA==/",
      eTag: "510019ef-0000-0e00-0000-685a96ca0000",
      attachments: "attachments/",
      ts: 1750767306,
    },
    {
      id: "300bb161-ff8e-4fce-82df-5bcc08a092fb",
      tenantId: "",
      name: "Adaptability",
      description:
        "The ability to adjust to new conditions and changes in the workplace",
      timestamp: "2025-06-24 13:14:28",
      rid: "ybsGAJCIXnBNBQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBNBQAAAAAAAA==/",
      eTag: "5100feec-0000-0e00-0000-685a96a10000",
      attachments: "attachments/",
      ts: 1750767265,
    },
  ];

  expect(areTagsEqual(documentTags, selectedTags)).toBeTruthy();
});

test("selected tags and document tags are not the same", () => {
  const documentTags: DocumentTag[] = [
    {
      id: "d177ffd6-b70f-4225-ad74-7e20967ac3e8",
      tenantId: "",
      name: "AI_Applications",
      description: "Use of AI in summarizing and data extraction",
      timestamp: "2025-06-24 13:15:09",
      rid: "ybsGAJCIXnBlBQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBlBQAAAAAAAA==/",
      eTag: "510019ef-0000-0e00-0000-685a96ca0000",
      attachments: "attachments/",
      ts: 1750767306,
    },
    {
      id: "300bb161-ff8e-4fce-82df-5bcc08a092fb",
      tenantId: "",
      name: "Adaptability",
      description:
        "The ability to adjust to new conditions and changes in the workplace",
      timestamp: "2025-06-24 13:14:28",
      rid: "ybsGAJCIXnBNBQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBNBQAAAAAAAA==/",
      eTag: "5100feec-0000-0e00-0000-685a96a10000",
      attachments: "attachments/",
      ts: 1750767265,
    },
  ];

  const selectedTags: DocumentTag[] = [
    {
      id: "d177ffd6-b70f-4225-ad74-7e20967ac3e8",
      tenantId: "",
      name: "AI_Applications",
      description: "Use of AI in summarizing and data extraction",
      timestamp: "2025-06-24 13:15:09",
      rid: "ybsGAJCIXnBlBQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBlBQAAAAAAAA==/",
      eTag: "510019ef-0000-0e00-0000-685a96ca0000",
      attachments: "attachments/",
      ts: 1750767306,
    },
  ];

  expect(areTagsEqual(documentTags, selectedTags)).toBeFalsy();
});

test("selected tags has more tags than documents, should not be the same", () => {
  const documentTags: DocumentTag[] = [
    {
      id: "d177ffd6-b70f-4225-ad74-7e20967ac3e8",
      tenantId: "",
      name: "AI_Applications",
      description: "Use of AI in summarizing and data extraction",
      timestamp: "2025-06-24 13:15:09",
      rid: "ybsGAJCIXnBlBQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBlBQAAAAAAAA==/",
      eTag: "510019ef-0000-0e00-0000-685a96ca0000",
      attachments: "attachments/",
      ts: 1750767306,
    },
    {
      id: "300bb161-ff8e-4fce-82df-5bcc08a092fb",
      tenantId: "",
      name: "Adaptability",
      description:
        "The ability to adjust to new conditions and changes in the workplace",
      timestamp: "2025-06-24 13:14:28",
      rid: "ybsGAJCIXnBNBQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBNBQAAAAAAAA==/",
      eTag: "5100feec-0000-0e00-0000-685a96a10000",
      attachments: "attachments/",
      ts: 1750767265,
    },
  ];

  const selectedTags: DocumentTag[] = [
    {
      id: "5b934878-dfac-4691-a535-bc462efe1025",
      tenantId: "",
      name: "Brand_Management",
      description: "The process of managing and developing a brand",
      timestamp: "2025-06-24 13:14:13",
      rid: "ybsGAJCIXnA9BQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnA9BQAAAAAAAA==/",
      eTag: "51004eec-0000-0e00-0000-685a96930000",
      attachments: "attachments/",
      ts: 1750767251,
    },
    {
      id: "d177ffd6-b70f-4225-ad74-7e20967ac3e8",
      tenantId: "",
      name: "AI_Applications",
      description: "Use of AI in summarizing and data extraction",
      timestamp: "2025-06-24 13:15:09",
      rid: "ybsGAJCIXnBlBQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBlBQAAAAAAAA==/",
      eTag: "510019ef-0000-0e00-0000-685a96ca0000",
      attachments: "attachments/",
      ts: 1750767306,
    },
    {
      id: "300bb161-ff8e-4fce-82df-5bcc08a092fb",
      tenantId: "",
      name: "Adaptability",
      description:
        "The ability to adjust to new conditions and changes in the workplace",
      timestamp: "2025-06-24 13:14:28",
      rid: "ybsGAJCIXnBNBQAAAAAAAA==",
      self: "dbs/ybsGAA==/colls/ybsGAJCIXnA=/docs/ybsGAJCIXnBNBQAAAAAAAA==/",
      eTag: "5100feec-0000-0e00-0000-685a96a10000",
      attachments: "attachments/",
      ts: 1750767265,
    },
  ];

  expect(areTagsEqual(documentTags, selectedTags)).toBeFalsy();
});
