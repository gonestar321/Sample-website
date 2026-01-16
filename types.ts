
export interface NavItem {
  label: string;
  path: string;
}

export interface CarouselImage {
  url: string;
  caption: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface InsightResponse {
  topic: string;
  content: string;
  references: string[];
}
