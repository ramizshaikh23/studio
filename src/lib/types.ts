import type {ControlCaptionStyleOutput} from '@/ai/flows/control-caption-style';

export type CaptionStyle = 'brief' | 'detailed' | 'formal' | 'safe';

export type CaptionerOutput = ControlCaptionStyleOutput & {
  mediaType: 'image' | 'video';
  fileName: string;
};
