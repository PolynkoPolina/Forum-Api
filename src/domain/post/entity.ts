import type { PublicUser } from "../user/repository";
import type { ReturnCategoryData } from "../category/repository";
import type { Comment } from "../comment/entity";

export interface Post {
	id: number;
	title: string;
	content: string;
	category: ReturnCategoryData;
	author: PublicUser;
	comments?: Comment[];
}
