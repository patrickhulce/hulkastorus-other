"use client";

import {AppShell} from "@/components/app-shell";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Progress} from "@/components/ui/progress";
import {useCallback} from "react";

export default function Dashboard() {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    // Handle file upload logic here
    console.log("Files dropped:", acceptedFiles);
  }, []);

  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-600">Upload and manage your files</p>
        </div>

        {/* Drag and Drop Zone */}
        <Card className="border-2 border-dashed border-gray-300 hover:border-green-500 transition-colors">
          <CardContent className="p-12 text-center">
            <div className="space-y-4">
              <div className="text-4xl">📁</div>
              <div>
                <h3 className="text-lg font-semibold">Drop files or click to browse</h3>
                <p className="text-gray-600">Upload your files to get instant public URLs</p>
              </div>
              <Button className="bg-green-600 hover:bg-green-700">Choose Files</Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Recent Uploads */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Uploads</CardTitle>
              <CardDescription>Your latest files</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">📄</div>
                    <div>
                      <div className="font-medium">model.ckpt</div>
                      <div className="text-sm text-gray-600">2.1 GB • 2 hours ago</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    ...
                  </Button>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">📄</div>
                    <div>
                      <div className="font-medium">dataset.zip</div>
                      <div className="text-sm text-gray-600">850 MB • 1 day ago</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    ...
                  </Button>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">📄</div>
                    <div>
                      <div className="font-medium">notes.txt</div>
                      <div className="text-sm text-gray-600">4 KB • 3 days ago</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    ...
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Usage Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Usage Stats</CardTitle>
              <CardDescription>Your current usage</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Total Used</span>
                  <span>56 GB / 100 GB</span>
                </div>
                <Progress value={56} className="h-2" />
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Top File Types</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <div className="flex justify-between">
                    <span>.ckpt</span>
                    <span>32 GB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>.zip</span>
                    <span>18 GB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>.jpg</span>
                    <span>6 GB</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-orange-600">Expiring Soon</h4>
                <p className="text-sm text-gray-600">4 files expire in the next 7 days</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
