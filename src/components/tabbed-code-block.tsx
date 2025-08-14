"use client";

import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";

interface CodeExample {
  language: string;
  code: string;
  output?: string;
}

interface TabbedCodeBlockProps {
  examples: CodeExample[];
}

export function TabbedCodeBlock({examples}: TabbedCodeBlockProps) {
  return (
    <div className="border rounded-lg bg-muted/50 overflow-hidden">
      <Tabs defaultValue={examples[0]?.language} className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-12 rounded-none border-b bg-background">
          {examples.map((example) => (
            <TabsTrigger
              key={example.language}
              value={example.language}
              className="data-[state=active]:bg-muted rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
            >
              {example.language}
            </TabsTrigger>
          ))}
        </TabsList>
        {examples.map((example) => (
          <TabsContent key={example.language} value={example.language} className="p-6">
            <pre className="text-sm font-mono">
              <code className="block">
                {example.code.split("\n").map((line, index) => (
                  <div key={index} className="text-foreground">
                    {line}
                  </div>
                ))}
                {example.output && (
                  <>
                    <div className="text-muted-foreground mt-2">
                      {example.output.split("\n").map((line, index) => (
                        <div key={index} className="text-green-600">
                          {line}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </code>
            </pre>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
