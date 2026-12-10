// GlobalSound — songs are stored in the user-owned Hugging Face dataset.
// The publication relay keeps the Hugging Face write token out of the browser.
window.MUSICMAPS_CONFIG = {
  hfDataset: "Juoguessr/Global_Sounds",
  hfReadUrl: "https://huggingface.co/datasets/Juoguessr/Global_Sounds/resolve/main/tracks.jsonl",
  hfApiUrl: "https://bmtunwyxpatbesgcrhfy.supabase.co/functions/v1/globalsound-hf",
  metadataApiUrl: "https://bmtunwyxpatbesgcrhfy.supabase.co/functions/v1/globalsound-metadata",
  anonKey: "sb_publishable_fSpSAuDIxguTmdY0gbDnWQ_D_YBR5KU",
};
