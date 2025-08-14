import {TopNavbar} from "@/components/top-navbar";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";

export default function Docs() {
  return (
    <div className="min-h-screen bg-white">
      <TopNavbar />

      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Documentation</h1>
          <p className="text-xl text-gray-600">
            Everything you need to get started with Hulkastorus
          </p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Quick Start</CardTitle>
              <CardDescription>Get up and running in minutes</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="cli" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="cli">CLI</TabsTrigger>
                  <TabsTrigger value="web">Web Interface</TabsTrigger>
                </TabsList>
                <TabsContent value="cli" className="mt-4">
                  <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm space-y-2">
                    <div># Install the CLI</div>
                    <div>$ npm install -g hulkastorus</div>
                    <div></div>
                    <div># Upload a file</div>
                    <div>$ hulk put my-file.zip</div>
                    <div className="text-blue-400">https://hulk.st/or.us/abc123</div>
                  </div>
                </TabsContent>
                <TabsContent value="web" className="mt-4">
                  <div className="space-y-4">
                    <p>1. Sign up for a free account</p>
                    <p>2. Drag and drop files to upload</p>
                    <p>3. Share the generated links</p>
                    <Button className="bg-green-600 hover:bg-green-700">
                      Try the Web Interface
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>API Reference</CardTitle>
              <CardDescription>Complete API documentation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold">Upload a File</h4>
                  <div className="bg-gray-100 p-3 rounded font-mono text-sm">
                    POST /api/v1/files
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold">List Files</h4>
                  <div className="bg-gray-100 p-3 rounded font-mono text-sm">GET /api/v1/files</div>
                </div>
                <div>
                  <h4 className="font-semibold">Download File</h4>
                  <div className="bg-gray-100 p-3 rounded font-mono text-sm">
                    GET /api/v1/files/:id/download
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Examples</CardTitle>
              <CardDescription>Common use cases and code samples</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Python SDK</h4>
                  <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>import hulkastorus</div>
                    <div></div>
                    <div># Upload a file</div>
                    <div>url = hulkastorus.put("model.ckpt")</div>
                    <div>print(f"File available at: {"{url}"}")</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">cURL</h4>
                  <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>curl -X POST https://hulk.st/api/v1/files \</div>
                    <div> -H "Authorization: Bearer YOUR_API_KEY" \</div>
                    <div> -F "file=@model.ckpt"</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
