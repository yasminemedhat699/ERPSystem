import { PageHeader } from '../../components/erp/PageHeader';
import { Card } from '../../components/ui/card';
import { FileText, Download, Calendar, TrendingUp } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';

const reports = [
  { id: 1, name: 'Profit & Loss Statement', period: 'March 2026', date: '2026-03-15', type: 'Financial', status: 'Ready' },
  { id: 2, name: 'Balance Sheet', period: 'March 2026', date: '2026-03-15', type: 'Financial', status: 'Ready' },
  { id: 3, name: 'Cash Flow Statement', period: 'March 2026', date: '2026-03-15', type: 'Financial', status: 'Ready' },
  { id: 4, name: 'Trial Balance', period: 'March 2026', date: '2026-03-15', type: 'Financial', status: 'Ready' },
  { id: 5, name: 'Sales Report', period: 'March 2026', date: '2026-03-15', type: 'Sales', status: 'Ready' },
  { id: 6, name: 'Expense Analysis', period: 'March 2026', date: '2026-03-15', type: 'Expense', status: 'Ready' },
  { id: 7, name: 'Accounts Receivable Aging', period: 'March 2026', date: '2026-03-15', type: 'AR', status: 'Ready' },
  { id: 8, name: 'Accounts Payable Aging', period: 'March 2026', date: '2026-03-15', type: 'AP', status: 'Ready' },
  { id: 9, name: 'Inventory Valuation', period: 'March 2026', date: '2026-03-15', type: 'Inventory', status: 'Ready' },
  { id: 10, name: 'Tax Summary Report', period: 'Q1 2026', date: '2026-03-31', type: 'Tax', status: 'Ready' },
];

export function FinancialReports() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Financial Reports"
        subtitle="Generate and download financial reports"
        primaryAction={{
          label: 'Generate Custom Report',
          onClick: () => console.log('Generate report'),
        }}
      />

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-muted/30 rounded-[12px] p-1">
          <TabsTrigger value="all" className="rounded-[10px]">All Reports</TabsTrigger>
          <TabsTrigger value="financial" className="rounded-[10px]">Financial</TabsTrigger>
          <TabsTrigger value="sales" className="rounded-[10px]">Sales</TabsTrigger>
          <TabsTrigger value="tax" className="rounded-[10px]">Tax</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((report) => (
              <Card key={report.id} className="p-6 rounded-[14px] border border-border/50 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#3A86FF]/10 rounded-xl">
                    <FileText className="w-6 h-6 text-[#3A86FF]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{report.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{report.period}</p>
                    <div className="flex items-center gap-2">
                      <Button size="sm" className="rounded-[10px]">
                        <Download className="w-3 h-3 mr-1" />
                        PDF
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-[10px]">
                        <Download className="w-3 h-3 mr-1" />
                        Excel
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="financial" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.filter(r => r.type === 'Financial').map((report) => (
              <Card key={report.id} className="p-6 rounded-[14px] border border-border/50 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#3A86FF]/10 rounded-xl">
                    <FileText className="w-6 h-6 text-[#3A86FF]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{report.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{report.period}</p>
                    <div className="flex items-center gap-2">
                      <Button size="sm" className="rounded-[10px]">
                        <Download className="w-3 h-3 mr-1" />
                        PDF
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-[10px]">
                        <Download className="w-3 h-3 mr-1" />
                        Excel
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sales" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.filter(r => r.type === 'Sales').map((report) => (
              <Card key={report.id} className="p-6 rounded-[14px] border border-border/50 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#3A86FF]/10 rounded-xl">
                    <FileText className="w-6 h-6 text-[#3A86FF]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{report.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{report.period}</p>
                    <div className="flex items-center gap-2">
                      <Button size="sm" className="rounded-[10px]">
                        <Download className="w-3 h-3 mr-1" />
                        PDF
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-[10px]">
                        <Download className="w-3 h-3 mr-1" />
                        Excel
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tax" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.filter(r => r.type === 'Tax').map((report) => (
              <Card key={report.id} className="p-6 rounded-[14px] border border-border/50 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#3A86FF]/10 rounded-xl">
                    <FileText className="w-6 h-6 text-[#3A86FF]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{report.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{report.period}</p>
                    <div className="flex items-center gap-2">
                      <Button size="sm" className="rounded-[10px]">
                        <Download className="w-3 h-3 mr-1" />
                        PDF
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-[10px]">
                        <Download className="w-3 h-3 mr-1" />
                        Excel
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Card className="p-6 rounded-[14px] border border-border/50">
        <h3 className="text-lg font-semibold mb-4">Quick Report Generator</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Report Type</label>
            <Select defaultValue="profit-loss">
              <SelectTrigger className="rounded-[12px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="profit-loss">Profit & Loss</SelectItem>
                <SelectItem value="balance-sheet">Balance Sheet</SelectItem>
                <SelectItem value="cash-flow">Cash Flow</SelectItem>
                <SelectItem value="trial-balance">Trial Balance</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Period</label>
            <Select defaultValue="this-month">
              <SelectTrigger className="rounded-[12px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="this-month">This Month</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="this-quarter">This Quarter</SelectItem>
                <SelectItem value="this-year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Format</label>
            <Select defaultValue="pdf">
              <SelectTrigger className="rounded-[12px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="excel">Excel</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button className="mt-4 rounded-[12px]">
          Generate Report
        </Button>
      </Card>
    </div>
  );
}
