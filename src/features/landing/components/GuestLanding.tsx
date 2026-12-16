import Link from 'next/link';
import {
    ArrowRight,
    BookOpen,
    Feather,
    Globe,
    PenTool,
    ShieldCheck,
    Sparkles,
    Users,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

import { ROUTES } from '@config/routes';

const FEATURES = [
    {
        icon: PenTool,
        title: 'Distraction-Free Writing',
        description:
            'Focus purely on your words with a clean editor built for structured articles, tutorials, and long-form essays.',
    },
    {
        icon: Users,
        title: 'Follow Favorite Authors',
        description:
            'Build a personalized reading circle by following writers and developers whose work inspires you.',
    },
    {
        icon: Globe,
        title: 'Open & Accessible',
        description:
            'Every published post gets a clean, shareable link that anyone can read without paywalls or clutter.',
    },
    {
        icon: ShieldCheck,
        title: 'Own Your Content',
        description:
            'Edit, update, or manage your posts anytime from your personal profile with full control over what you share.',
    },
];

const STEPS = [
    {
        step: '01',
        title: 'Create your account',
        description:
            'Sign up in seconds with a username and email to set up your writer profile.',
    },
    {
        step: '02',
        title: 'Write and publish',
        description:
            'Draft your post with a clear title, summary, and content, then publish it to the community.',
    },
    {
        step: '03',
        title: 'Connect with readers',
        description:
            'Grow your audience, follow other authors, and discover fresh perspectives.',
    },
];

const GuestLanding = () => {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            <main className="flex-1">
                <section className="border-b bg-muted/30 py-20 md:py-28">
                    <div className="container mx-auto max-w-4xl px-4 text-center">
                        <Badge
                            variant="secondary"
                            className="mb-5 px-3 py-1 text-xs font-medium"
                        >
                            <Sparkles className="mr-1.5 h-3.5 w-3.5 text-primary" />
                            A minimalist home for writers &amp; curious readers
                        </Badge>

                        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
                            Where thoughtful ideas find their{' '}
                            <span className="text-muted-foreground">
                                voice.
                            </span>
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg leading-relaxed">
                            Publish deep dives, share tutorials, and follow
                            independent voices—without noisy algorithms, ads, or
                            paywalls getting in the way.
                        </p>

                        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
                            <Button size="lg" className="w-full sm:w-auto">
                                <ArrowRight className="ml-2 h-4 w-4" />
                                <Link href={ROUTES.SIGN_IN}>
                                    Start Writing for Free
                                </Link>
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="w-full sm:w-auto"
                            >
                                <BookOpen className="mr-2 h-4 w-4" />
                                <Link href={ROUTES.SIGN_UP}>
                                    Explore the Blog
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                <section
                    id="features"
                    className="container mx-auto max-w-6xl px-4 py-20"
                >
                    <div className="mx-auto max-w-2xl text-center mb-12">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Built for clarity and focus
                        </h2>
                        <p className="mt-3 text-muted-foreground">
                            Everything you need to write, publish, and build a
                            readership—and nothing you don&apos;t.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {FEATURES.map((feature) => {
                            const Icon = feature.icon;
                            return (
                                <Card
                                    key={feature.title}
                                    className="border-border/80"
                                >
                                    <CardHeader>
                                        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <CardTitle className="text-lg">
                                            {feature.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-sm leading-relaxed">
                                            {feature.description}
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </section>

                <Separator className="mx-auto max-w-6xl" />

                <section
                    id="how-it-works"
                    className="container mx-auto max-w-6xl px-4 py-20"
                >
                    <div className="mx-auto max-w-2xl text-center mb-12">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            How it works
                        </h2>
                        <p className="mt-3 text-muted-foreground">
                            Go from an idea to a published article in three
                            simple steps.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-3">
                        {STEPS.map((item) => (
                            <div
                                key={item.step}
                                className="relative rounded-xl border bg-card p-6 text-card-foreground shadow-sm"
                            >
                                <span className="text-3xl font-extrabold text-muted-foreground/30">
                                    {item.step}
                                </span>
                                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section
                    id="about"
                    className="container mx-auto max-w-6xl px-4 pb-20"
                >
                    <Card className="bg-muted/40 border-border/80">
                        <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="max-w-xl text-center md:text-left">
                                <Badge variant="outline" className="mb-3">
                                    Join the Community
                                </Badge>
                                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                    Ready to share your perspective?
                                </h2>
                                <p className="mt-3 text-muted-foreground leading-relaxed">
                                    Whether you&apos;re documenting what you
                                    build, writing technical guides, or sharing
                                    personal essays, your space is ready.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                                <Button size="lg">
                                    <Link href={ROUTES.SIGN_UP}>
                                        Create Free Account
                                    </Link>
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                                <Button size="lg" variant="outline">
                                    <Link href={ROUTES.SIGN_IN}>Sign In</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </section>
            </main>

            <footer className="border-t py-8">
                <div className="container mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2 font-semibold text-foreground">
                        <Feather className="h-4 w-4 text-primary" />
                        <span>JustWrite</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default GuestLanding;
