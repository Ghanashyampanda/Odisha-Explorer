import { getCultureData } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, BookOpen, Brush, Drama, Languages, Music, PersonStanding, Shirt, Landmark } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import React from "react";

const cultureIcons: Record<string, React.ElementType> = {
    "Odissi Dance & Music": Music,
    "Pattachitra Painting": Brush,
    "Sambalpuri Saree": Shirt,
    "Sand Art": Landmark,
    "Odia Literature": BookOpen,
    "Silver Filigree (Tarakasi)": Brush,
    "Applique Work (Pipli)": Brush,
    "Gotipua Dance": Drama,
    "Chhau Dance": Drama,
    "Languages of Odisha": Languages,
}

export default async function CulturePage() {
    const cultureData = await getCultureData();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Culture & Heritage</h1>
                <p className="text-muted-foreground">Discover the vibrant traditions and art forms that define Odisha.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cultureData.map((item) => {
                     const Icon = cultureIcons[item.name] || Brush;
                     return (
                        <Card key={item.id} className="flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
                            <CardHeader className="flex-row items-center gap-4">
                                <div className="p-3 bg-primary/10 rounded-lg">
                                     <Icon className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="font-headline text-xl">{item.name}</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-muted-foreground text-sm">{item.description}</p>
                            </CardContent>
                             <CardFooter className="flex flex-col items-start gap-3">
                                {item.famousFigure && (
                                     <Badge variant="secondary" asChild>
                                        <Link href={item.famousFigureLink || '#'} target="_blank" className="flex items-center gap-2">
                                            <PersonStanding className="h-3 w-3" />
                                            {item.famousFigure}
                                            <ArrowUpRight className="h-3 w-3" />
                                        </Link>
                                     </Badge>
                                )}
                                {item.relatedLinks && item.relatedLinks.map(link => (
                                    <Button key={link.url} variant="link" size="sm" asChild className="p-0 h-auto">
                                        <Link href={link.url} target="_blank">
                                            {link.label}
                                            <ArrowUpRight className="ml-1 h-4 w-4" />
                                        </Link>
                                    </Button>
                                ))}
                            </CardFooter>
                        </Card>
                )})}
            </div>
        </div>
    );
}

    