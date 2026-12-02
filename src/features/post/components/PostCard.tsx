import {FC} from "react";
import { useRouter } from "next/navigation";

import {PostCardAttributes} from "@features/post/types";

import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@components/ui/card";
import {CalendarIcon} from "lucide-react";

import {formatToLongDate} from "@features/post/lib/utils";

import { ROUTES } from "@config/routes";

const PostCard: FC<PostCardAttributes> = ({title, description, author, slug, createdAt}) => {
    const router = useRouter();


    return (
        <Card className="min-h-70 flex flex-col justify-between w-full transition-shadow hover:shadow-md">
            <div className="h-full flex flex-col justify-between">
                <CardHeader className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarIcon className="size-3.5" />
                        <span>{formatToLongDate(createdAt)}</span>
                    </div>
                    <CardTitle
                        onClick={() => router.replace(ROUTES.ONE_POST_PAGE(slug))}
                        className="line-clamp-3 cursor-pointer text-xl leading-snug"
                    >
                        {title}
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <CardDescription className="line-clamp-3 text-sm text-muted-foreground">
                        {description}
                    </CardDescription>
                </CardContent>
            </div>

            <CardFooter className="border-t pt-4">
                <div className="flex items-center gap-2.5">
                    <span className="text-sm font-medium">{author.name}</span>
                </div>
            </CardFooter>
        </Card>
    )
}