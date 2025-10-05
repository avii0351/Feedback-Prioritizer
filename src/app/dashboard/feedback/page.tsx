// src/app/dashboard/feedback/page.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MoreHorizontal } from "lucide-react";
import { useAnalysisStore } from "@/store/analysisStore"; // NEW: Import the store

export default function FeedbackPage() {
  // NEW: Get the live feedback data from our shared store
  const { allFeedbackData } = useAnalysisStore();

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Tabs defaultValue="all">
        <div className="flex items-center">
            <TabsList>
                <TabsTrigger value="all">All ({allFeedbackData.length})</TabsTrigger>
                {/* Filtering logic can be added later */}
            </TabsList>
        </div>
        <TabsContent value="all">
            <Card className="mt-4">
                <CardHeader>
                    <CardTitle>All Feedback</CardTitle>
                    <CardDescription>Browse, filter, and manage all submitted feedback.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[40px]"><Checkbox /></TableHead>
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead className="w-[120px]">Status</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Source</TableHead>
                                <TableHead>Reporter</TableHead>
                                <TableHead className="w-[50px]">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {allFeedbackData.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell><Checkbox /></TableCell>
                                    <TableCell className="font-medium">{item.id}</TableCell>
                                    <TableCell><Badge variant="outline">{item.status}</Badge></TableCell>
                                    <TableCell>{item.title}</TableCell>
                                    <TableCell>{item.source}</TableCell>
                                    <TableCell>{item.reporter}</TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger><MoreHorizontal className="h-4 w-4"/></DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                                <DropdownMenuItem>Change Status</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}