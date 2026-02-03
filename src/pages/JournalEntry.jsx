import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X } from 'lucide-react';

const JournalEntry = () => {
    const [formData, setFormData] = useState({
        assetClass: 'crypto',
        pair: '',
        direction: 'long',
        entryPrice: '',
        exitPrice: '',
        positionSize: '',
        date: new Date().toISOString().split('T')[0],
        notes: '',
        tags: '',
        status: 'open'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Journal Entry Submitted:", formData);
        // Here we would typically save to context or backend
        // For now, just reset or show success
        alert("Trade saved successfully!");
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Log Trade</h2>
                    <p className="text-muted-foreground">Record a new trade entry in your journal.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <Card>
                    <CardHeader>
                        <CardTitle>Trade Details</CardTitle>
                        <CardDescription>Enter the specifics of your trade execution.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">

                        {/* Row 1: Asset Info */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="assetClass">Asset Class</Label>
                                <Select
                                    value={formData.assetClass}
                                    onValueChange={(value) => handleSelectChange('assetClass', value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select asset class" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="forex">Forex</SelectItem>
                                        <SelectItem value="crypto">Crypto</SelectItem>
                                        <SelectItem value="stocks">Stocks</SelectItem>
                                        <SelectItem value="indices">Indices</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="pair">Pair / Symbol</Label>
                                <Input
                                    id="pair"
                                    name="pair"
                                    placeholder="e.g. BTC/USD, EUR/USD, AAPL"
                                    value={formData.pair}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="direction">Direction</Label>
                                <Select
                                    value={formData.direction}
                                    onValueChange={(value) => handleSelectChange('direction', value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select direction" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="long">Long (Buy)</SelectItem>
                                        <SelectItem value="short">Short (Sell)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Row 2: Price & Size */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="entryPrice">Entry Price</Label>
                                <Input
                                    id="entryPrice"
                                    name="entryPrice"
                                    type="number"
                                    step="any"
                                    placeholder="0.00"
                                    value={formData.entryPrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="exitPrice">Exit Price (Target)</Label>
                                <Input
                                    id="exitPrice"
                                    name="exitPrice"
                                    type="number"
                                    step="any"
                                    placeholder="0.00"
                                    value={formData.exitPrice}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="positionSize">Position Size</Label>
                                <Input
                                    id="positionSize"
                                    name="positionSize"
                                    type="number"
                                    step="any"
                                    placeholder="Units / Lots"
                                    value={formData.positionSize}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Row 3: Date & Tags */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="date">Date Executed</Label>
                                <Input
                                    id="date"
                                    name="date"
                                    type="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="tags">Tags</Label>
                                <Input
                                    id="tags"
                                    name="tags"
                                    placeholder="e.g. Breakout, Scalp, News"
                                    value={formData.tags}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="notes">Trade Notes / Analysis</Label>
                            <Textarea
                                id="notes"
                                name="notes"
                                placeholder="Describe your entry reasons, emotions, and market conditions..."
                                className="min-h-[120px]"
                                value={formData.notes}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="flex justify-end gap-4 pt-4">
                            <Button variant="outline" type="button" onClick={() => window.history.back()}>
                                Cancel
                            </Button>
                            <Button type="submit">
                                <Save className="mr-2 h-4 w-4" />
                                Save Trade
                            </Button>
                        </div>

                    </CardContent>
                </Card>
            </form>
        </div>
    );
};

export default JournalEntry;
