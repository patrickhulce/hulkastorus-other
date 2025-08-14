"use client";

import {AppShell} from "@/components/app-shell";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table";
import {Badge} from "@/components/ui/badge";
import Link from "next/link";

interface FileManagerProps {
  params: Promise<{path: string}>;
}

export default function FileManager({params}: FileManagerProps) {
  // In a real app, you'd use the path parameter to load the correct directory
  // For now, we'll show mock data

  const breadcrumbs = [
    {name: "Home", path: "/"},
    {name: "datasets", path: "/datasets"},
    {name: "2025", path: "/datasets/2025"},
  ];

  const files = [
    {
      id: "1",
      name: "model.ckpt",
      type: "file",
      size: "2.1 GB",
      modified: "2025-06-04 14:12",
      permissions: "public",
      expires: null,
      icon: "📄",
    },
    {
      id: "2",
      name: "notes.txt",
      type: "file",
      size: "4 KB",
      modified: "2025-06-04 14:12",
      permissions: "private",
      expires: "2025-07-01",
      icon: "📄",
    },
    {
      id: "3",
      name: "images",
      type: "directory",
      size: null,
      modified: "2025-06-01",
      permissions: "private",
      expires: null,
      icon: "📁",
    },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm">
          {breadcrumbs.map((crumb, index) => (
            <div key={crumb.path} className="flex items-center space-x-2">
              <Link href={`/app/browse${crumb.path}`} className="text-green-600 hover:underline">
                {crumb.name}
              </Link>
              {index < breadcrumbs.length - 1 && <span className="text-gray-400">{">"}</span>}
            </div>
          ))}
        </nav>

        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Input placeholder="Filter files..." className="w-64" />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                🔍
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">New Folder</Button>
            <Button className="bg-green-600 hover:bg-green-700">Upload</Button>
          </div>
        </div>

        {/* File Table */}
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Modified</TableHead>
                <TableHead>Permissions</TableHead>
                <TableHead>Expires</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {files.map((file) => (
                <TableRow key={file.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{file.icon}</span>
                      <span className="font-medium">{file.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{file.size || "—"}</TableCell>
                  <TableCell>{file.modified}</TableCell>
                  <TableCell>
                    <Badge variant={file.permissions === "public" ? "default" : "secondary"}>
                      {file.permissions === "public" ? "🌐 Public" : "👤 Private"}
                    </Badge>
                  </TableCell>
                  <TableCell>{file.expires || "—"}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      ...
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppShell>
  );
}
