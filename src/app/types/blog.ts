export interface Blog {
  _id: string;
  title: string;
  slug: string;
  image: string;
  summary: string;
  content: string;
  author: string;
  status: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BlogResponse {
  success: boolean;
  total: number;
  data: Blog[];
}

export interface BlogDetailResponse {
  success: boolean;
  data: Blog;
}