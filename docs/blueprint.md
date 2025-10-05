# **App Name**: ContextAware Captioner

## Core Features:

- Image/Video Input: Accept a local image or video file path as input. For videos, sample 8–16 frames uniformly; optional temporal aggregation with a small LSTM or TCN module
- Caption Generation: Encoder extracts spatial (and optionally temporal) features. Decoder generates caption conditioned on: Encoder features, Retrieved factual snippets from FAISS index, User-selected style token. Ensure sequence padding and proper handling of LSTM input lengths
- Style Control: User can select: <brief> (concise), <detailed> (verbose), <formal> (professional), <safe> (filtered content). Decoder must be trained to respond to these tokens
- Contextual Fact Retrieval: FAISS index retrieves top-K relevant snippets. Snippets are integrated via concatenated embeddings or attention conditioning in the decoder. Optional: support local knowledge base for personalization using a tool.
- Attention Map Visualization: Overlay attention map on image or video frames. For videos: generate per-frame heatmaps and optionally combine for timeline visualization. Save attention map in /outputs/attention_maps/
- Confidence Score: Report confidence as softmax probability or retrieval-based weighted score. Include in output JSON for transparency
- Local Output Saving: Save all outputs in organized folder structure:

## Style Guidelines:

- Primary color: Deep purple (#673AB7) to convey intelligence and sophistication.
- Background color: Very light gray (#F5F5F5) to provide a clean and neutral backdrop.
- Accent color: Teal (#009688), an analogous hue, but contrasting, to highlight key elements.
- Headline font: 'Space Grotesk', a sans-serif, for titles and short information snippets. Body font: 'Inter', a sans-serif, for readability of the bulk information.
- Minimalist, monochrome icons to represent different style control tokens (e.g., a document icon for <formal>, a magnifying glass for <detailed>).
- Clean and structured layout, with clear separation between input, output, and control elements.
- Subtle animations during caption generation, such as a loading indicator or progress bar.