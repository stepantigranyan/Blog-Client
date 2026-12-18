'use client';

import { FC } from 'react';

import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationEllipsis,
} from '@/components/ui/pagination';

import { Button } from '@components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface LandingPaginationProps {
    allPages: number;
    currentPage: number;
    setPage: (page: number) => void;
}

const LandingPagination: FC<LandingPaginationProps> = ({
    allPages,
    currentPage,
    setPage,
}) => {
    return (
        <div>
            <Pagination>
                <PaginationContent className="grid grid-cols-[auto_1fr_auto]">
                    <div>
                        {currentPage > 1 && (
                            <PaginationItem>
                                <Button
                                    size="icon-sm"
                                    variant="ghost"
                                    onClick={() => setPage(currentPage - 1)}
                                >
                                    <ArrowLeft />
                                </Button>
                            </PaginationItem>
                        )}
                    </div>

                    <div className="flex items-center gap-x-1">
                        {currentPage > 2 && (
                            <PaginationItem>
                                <Button
                                    size="icon-sm"
                                    variant="ghost"
                                    onClick={() => setPage(1)}
                                >
                                    {1}
                                </Button>
                            </PaginationItem>
                        )}

                        {currentPage > 3 && (
                            <PaginationItem>
                                <PaginationEllipsis />
                            </PaginationItem>
                        )}

                        {currentPage > 1 && (
                            <PaginationItem>
                                <Button
                                    size="icon-sm"
                                    variant="ghost"
                                    onClick={() => setPage(currentPage - 1)}
                                >
                                    {currentPage - 1}
                                </Button>
                            </PaginationItem>
                        )}

                        <PaginationItem>
                            <Button size="icon-sm" variant="outline">
                                {currentPage}
                            </Button>
                        </PaginationItem>

                        {currentPage < allPages && (
                            <PaginationItem>
                                <Button
                                    size="icon-sm"
                                    variant="ghost"
                                    onClick={() => setPage(currentPage + 1)}
                                >
                                    {currentPage + 1}
                                </Button>
                            </PaginationItem>
                        )}

                        {currentPage < allPages - 2 && (
                            <PaginationItem>
                                <PaginationEllipsis />
                            </PaginationItem>
                        )}

                        {currentPage < allPages - 1 && (
                            <PaginationItem>
                                <Button
                                    size="icon-sm"
                                    variant="ghost"
                                    onClick={() => setPage(allPages)}
                                >
                                    {allPages}
                                </Button>
                            </PaginationItem>
                        )}
                    </div>

                    <div>
                        {currentPage < allPages && (
                            <PaginationItem>
                                <Button
                                    size="icon-sm"
                                    variant="ghost"
                                    onClick={() => setPage(currentPage + 1)}
                                >
                                    <ArrowRight />
                                </Button>
                            </PaginationItem>
                        )}
                    </div>
                </PaginationContent>
            </Pagination>
        </div>
    );
};

export default LandingPagination;
