/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ToolId =
  | 'merge'
  | 'split'
  | 'compress'
  | 'rotate'
  | 'watermark'
  | 'protect'
  | 'unlock'
  | 'pagenumber'
  | 'imagetopdf';

export interface Tool {
  id: ToolId;
  title: string;
  shortDescription: string;
  longDescription: string;
  category: 'organize' | 'optimize' | 'convert' | 'security';
  iconName: string;
  tag: string;
  isPopular?: boolean;
}

export interface WorkspaceFile {
  id: string;
  file: File;
  name: string;
  size: number;
  rotation?: number; // per-file default rotation
  pageCount?: number;
}

export const PDF_TOOLS: Tool[] = [
  {
    id: 'merge',
    title: 'Merge PDF',
    shortDescription: 'Combine multiple PDF files into one document.',
    longDescription: 'Merge and combine multiple PDF files in any order you like with our fast and secure client-side merger.',
    category: 'organize',
    iconName: 'Combine',
    tag: 'Organize',
    isPopular: true
  },
  {
    id: 'split',
    title: 'Split PDF',
    shortDescription: 'Extract ranges or individual pages from a PDF.',
    longDescription: 'Extract specific pages or custom page ranges from your PDF as single or separate files.',
    category: 'organize',
    iconName: 'Scissors',
    tag: 'Organize'
  },
  {
    id: 'compress',
    title: 'Compress PDF',
    shortDescription: 'Reduce PDF file size with extreme efficiency.',
    longDescription: 'Optimize document page layouts and content structures to reduce file size while preserving professional text and image rendering.',
    category: 'optimize',
    iconName: 'Minimize2',
    tag: 'Optimize',
    isPopular: true
  },
  {
    id: 'rotate',
    title: 'Rotate PDF',
    shortDescription: 'Rotate PDF pages exactly how you need.',
    longDescription: 'Rotate individual pages or the entire document clockwise or counter-clockwise in real-time.',
    category: 'organize',
    iconName: 'RotateCw',
    tag: 'Organize'
  },
  {
    id: 'watermark',
    title: 'Watermark',
    shortDescription: 'Add text watermark overlays to pages.',
    longDescription: 'Overlay professional stamps, passwords, drafts, or custom ownership text on all PDF pages with custom styling.',
    category: 'security',
    iconName: 'Stamp',
    tag: 'Security'
  },
  {
    id: 'pagenumber',
    title: 'Page Numbers',
    shortDescription: 'Embed page numbers in headers or footers.',
    longDescription: 'Add page numbers automatically with support for multiple formats, fonts, and positions.',
    category: 'organize',
    iconName: 'Hash',
    tag: 'Organize'
  },
  {
    id: 'imagetopdf',
    title: 'Images to PDF',
    shortDescription: 'Convert JPG, PNG, and WebP to PDF.',
    longDescription: 'Bundle and convert multiple image files into a single high-quality PDF. Change layout borders and dimensions instantly.',
    category: 'convert',
    iconName: 'FileImage',
    tag: 'Convert',
    isPopular: true
  },
  {
    id: 'protect',
    title: 'Protect PDF',
    shortDescription: 'Secure your files with high-strength passwords.',
    longDescription: 'Encrypt your PDF documents with custom passwords to prevent unauthorized viewing or copy operations.',
    category: 'security',
    iconName: 'Lock',
    tag: 'Security'
  },
  {
    id: 'unlock',
    title: 'Unlock PDF',
    shortDescription: 'Remove security locks and passwords from PDFs.',
    longDescription: 'Remove passwords and encryption layers from your PDF files to enable unrestricted access and viewing.',
    category: 'security',
    iconName: 'Unlock',
    tag: 'Security'
  }
];

export const CATEGORY_LABELS = {
  all: 'All Tools',
  organize: 'Organize PDF',
  optimize: 'Optimize PDF',
  convert: 'Convert PDF',
  security: 'Security & Integrity'
};
