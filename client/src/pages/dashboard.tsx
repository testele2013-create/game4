import React, { useState, useEffect } from "react";
import { useGameStore, Card } from "@/lib/game-store";
import { Button } from "@/components/ui/button";
import { Card as UICard, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import { 
  Coins, 
  CreditCard, 
  Trophy, 
  Zap, 
  Landmark, 
  Gavel, 
  Gift, 
  Fish, 
  Calculator, 
  Timer,
  TrendingUp,
  ShieldAlert
} from "lucide-react";
import { motion } from "framer-motion";

// --- Components ---

const StatCard = ({ icon: Icon, title, value, subtext }: any) => (
  <UICard className="bg-card/50 backdrop-blur border-primary/20">
    <CardContent className="p-6 flex items-center space-x-4">
      <div className="p-3 bg-primary/10 rounded-full">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
        {subtext && <p className="text-xs text-muted-foreground mt-1">{subtext}</p>}
      </div>
    </CardContent>
  </UICard>
);

const MathChallenge = () => {
  const { addCash, removeCash } = useGameStore();
  const [problem, setProblem] = useState<{ q: string; a: number } | null>(null);
  const [answer, setAnswer] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const generateProblem = () => {
    const a = Math.floor(Math.random() * 50) + 1;
    const b = Math.floor(Math.random() * 50) + 1;
    const op = Math.random() > 0.5 ? "+" : "-";
    const q = `${a} ${op} ${b}`;
    const ans = op === "+" ? a + b : a - b;
    setProblem({ q, a: ans });
    setAnswer("");
    setIsOpen(true);
  };

  const handleSubmit = () => {
    if (!problem) return;
    if (parseInt(answer) === problem.a) {
      addCash(250000);
      toast({ title: "Correct!", description: "You earned 250,000 Cash!" });
    } else {
      const success = removeCash(1000000);
      if (success) {
        toast({ title: "Wrong!", description: "You lost 1,000,000 Cash!", variant: "destructive" });
      } else {
        toast({ title: "Wrong!", description: "You lost all your cash!", variant: "destructive" });
      }
    }
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <Button onClick={generateProblem} className="w-full" variant="outline">
        <Calculator className="mr-2 h-4 w-4" /> Math Challenge
      </Button>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Math Challenge</DialogTitle>
          <CardDescription>Win 250k or lose 1M!</CardDescription>
        </DialogHeader>
        <div className="py-4">
          <div className="text-center text-3xl font-bold mb-4">{problem?.q} = ?</div>
          <Input 
            type="number" 
            value={answer} 
            onChange={(e) => setAnswer(e.target.value)} 
            placeholder="Enter answer"
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit}>Submit Answer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const BankSystem = () => {
  const { cash, depositToBank, bankDeposits } = useGameStore();
  const [amount, setAmount] = useState("");
  const [period, setPeriod] = useState("7");

  const handleDeposit = () => {
    const val = parseInt(amount);
    if (isNaN(val) || val <= 0) {
      toast({ title: "Invalid Amount", variant: "destructive" });
      return;
    }
    if (val > cash) {
      toast({ title: "Insufficient Funds", variant: "destructive" });
      return;
    }
    depositToBank(val, parseInt(period) as 7 | 30 | 90);
    setAmount("");
  };

  return (
    <div className="space-y-4">
      <UICard>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Landmark className="h-5 w-5"/> Bank of Discord</CardTitle>
          <CardDescription>Deposit cash for guaranteed returns.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 border rounded-lg text-center bg-secondary/20">
              <div className="font-bold text-primary">7 Days</div>
              <div className="text-xs text-muted-foreground">+5% Profit</div>
            </div>
            <div className="p-3 border rounded-lg text-center bg-secondary/20">
              <div className="font-bold text-primary">30 Days</div>
              <div className="text-xs text-muted-foreground">+45% Profit</div>
            </div>
            <div className="p-3 border rounded-lg text-center bg-secondary/20">
              <div className="font-bold text-primary">90 Days</div>
              <div className="text-xs text-muted-foreground">+311% Profit</div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Input 
              type="number" 
              placeholder="Amount to deposit" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)}
            />
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">7 Days</SelectItem>
                <SelectItem value="30">30 Days</SelectItem>
                <SelectItem value="90">90 Days</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleDeposit}>Deposit</Button>
          </div>
        </CardContent>
      </UICard>

      {bankDeposits.length > 0 && (
        <UICard>
          <CardHeader>
            <CardTitle className="text-sm">Active Deposits</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[100px]">
              <div className="space-y-2">
                {bankDeposits.map((dep, i) => (
                  <div key={i} className="flex justify-between items-center text-sm border-b pb-2 last:border-0">
                    <span>{dep.amount.toLocaleString()} Cash</span>
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-muted-foreground">{dep.days} days</span>
                      <span className="text-green-500">+{dep.profit.toLocaleString()} Profit</span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </UICard>
      )}
    </div>
  );
};

const GambleSystem = () => {
  const { cash, addCash, removeCash } = useGameStore();
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState<"win" | "lose" | null>(null);

  const handleGamble = () => {
    const val = parseInt(amount);
    if (isNaN(val) || val <= 0) return;
    if (val > cash) {
      toast({ title: "Insufficient Funds", variant: "destructive" });
      return;
    }

    if (Math.random() > 0.5) {
      addCash(val); // Double means adding the amount again (original + win)
      setResult("win");
      toast({ title: "You Won!", description: `Doubled your ${val.toLocaleString()} cash!` });
    } else {
      removeCash(val);
      setResult("lose");
      toast({ title: "You Lost", description: `Lost ${val.toLocaleString()} cash.`, variant: "destructive" });
    }
  };

  return (
    <UICard className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Coins className="h-5 w-5"/> High Stakes Gamble</CardTitle>
        <CardDescription>50% chance to double your money.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input 
            type="number" 
            placeholder="Amount" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <Button onClick={handleGamble} variant={result === "lose" ? "destructive" : "default"}>
            Roll
          </Button>
        </div>
        {result && (
          <div className={`text-center p-4 rounded-lg font-bold text-xl animate-in zoom-in ${result === 'win' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
            {result === 'win' ? 'WINNER!' : 'LOST!'}
          </div>
        )}
      </CardContent>
    </UICard>
  );
};

const CardInventory = () => {
  const { cards, evolveCard, cash } = useGameStore();

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <CreditCard className="w-5 h-5" /> Your Cards
          <Badge variant="secondary">{cards.length} Total</Badge>
        </h3>
      </div>
      
      <ScrollArea className="h-[400px] pr-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map((card) => {
            const evolveCost = 10000000 * Math.pow(10, card.evolveLevel);
            return (
              <motion.div 
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <UICard className="overflow-hidden border-primary/20 relative group">
                  <div className="absolute top-0 right-0 p-2">
                    <Badge variant={card.evolveLevel > 0 ? "default" : "outline"}>
                      +{card.evolveLevel}
                    </Badge>
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle>{card.name}</CardTitle>
                    <CardDescription>Value: {card.value.toLocaleString()}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button 
                      className="w-full" 
                      variant="secondary" 
                      size="sm"
                      onClick={() => evolveCard(card.id)}
                    >
                      <Zap className="w-3 h-3 mr-2" />
                      Evolve ({evolveCost >= 1000000000 ? `${evolveCost/1000000000}B` : `${evolveCost/1000000}M`})
                    </Button>
                  </CardFooter>
                </UICard>
              </motion.div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};

const ContractSystem = () => {
  const { cards, addCash } = useGameStore();
  
  const canFulfill = cards.length >= 30;

  const handleContract = () => {
    if (canFulfill) {
      addCash(5000000);
      toast({ title: "Contract Fulfilled!", description: "You received a massive reward!" });
    } else {
      toast({ title: "Requirements not met", description: "You need 30 cards to fulfill this contract.", variant: "destructive" });
    }
  };

  return (
    <UICard className="border-yellow-500/20 bg-yellow-500/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-yellow-500">
          <ShieldAlert className="w-5 h-5" /> Special Contract
        </CardTitle>
        <CardDescription>Collect 30 cards to claim the bounty.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{cards.length} / 30 Cards</span>
          </div>
          <Progress value={(cards.length / 30) * 100} className="h-2" />
          <Button 
            className="w-full mt-4" 
            disabled={!canFulfill} 
            onClick={handleContract}
            variant={canFulfill ? "default" : "outline"}
          >
            {canFulfill ? "Claim Reward" : "Locked"}
          </Button>
        </div>
      </CardContent>
    </UICard>
  );
};

const FishingSystem = () => {
  const { isFishing, fishEndTime, startFishing, collectFish } = useGameStore();
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    if (!isFishing || !fishEndTime) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const diff = fishEndTime - now;
      
      if (diff <= 0) {
        setTimeLeft("Ready!");
      } else {
        const minutes = Math.floor(diff / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        setTimeLeft(`${minutes}:${seconds < 10 ? '0' : ''}${seconds}`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isFishing, fishEndTime]);

  return (
    <UICard className="bg-blue-950/20 border-blue-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-400">
          <Fish className="w-5 h-5" /> Fishing Spot
        </CardTitle>
        <CardDescription>Takes 15 minutes to catch a card.</CardDescription>
      </CardHeader>
      <CardContent>
        {!isFishing ? (
          <Button onClick={startFishing} className="w-full bg-blue-600 hover:bg-blue-700">
            Start Fishing
          </Button>
        ) : (
          <div className="text-center space-y-2">
            <div className="text-2xl font-mono font-bold">{timeLeft}</div>
            {timeLeft === "Ready!" ? (
              <Button onClick={collectFish} className="w-full animate-pulse bg-green-600 hover:bg-green-700">
                Collect Catch
              </Button>
            ) : (
              <Button disabled className="w-full">
                Fishing...
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </UICard>
  );
};

const AdminEvents = () => {
  // Mock Admin Interface
  return (
    <div className="space-y-4">
      <UICard>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Gavel className="w-5 h-5"/> Auction House</CardTitle>
          <CardDescription>Start a bidding war for rare cards.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="Card Name" />
          <div className="flex gap-2">
            <Input type="number" placeholder="Start Price" />
            <Button variant="secondary">Start Auction</Button>
          </div>
        </CardContent>
      </UICard>

      <UICard>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Gift className="w-5 h-5"/> Giveaway</CardTitle>
          <CardDescription>Host a giveaway for the community.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="Card Name" />
          <div className="flex gap-2">
            <Input type="number" placeholder="Winners" />
            <Button variant="secondary">Start Giveaway</Button>
          </div>
        </CardContent>
      </UICard>
    </div>
  );
}

// --- Main Page ---

export default function Dashboard() {
  const { cash, cards } = useGameStore();

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 pb-20">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-glow bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
              DISCORD RPG
            </h1>
            <p className="text-muted-foreground">Bot Control Dashboard & Prototype</p>
          </div>
          <div className="flex items-center gap-2">
             <Badge variant="outline" className="text-xs">Mockup Mode</Badge>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard 
            icon={Coins} 
            title="Total Cash" 
            value={`$${cash.toLocaleString()}`} 
            subtext="Available Balance"
          />
          <StatCard 
            icon={CreditCard} 
            title="Total Cards" 
            value={cards.length} 
            subtext="In Inventory"
          />
          <StatCard 
            icon={Trophy} 
            title="Net Worth" 
            value={`$${(cash + cards.reduce((acc, c) => acc + c.value, 0)).toLocaleString()}`} 
            subtext="Cash + Assets"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Actions */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold tracking-tight">Quick Actions</h2>
            <MathChallenge />
            <ContractSystem />
            <FishingSystem />
            
            <UICard className="border-purple-500/20 bg-purple-500/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-400">
                  <Zap className="w-5 h-5" /> Hit Stone Event
                </CardTitle>
                <CardDescription>Trigger a random world event.</CardDescription>
              </CardHeader>
              <CardFooter>
                 <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={() => toast({ title: "Event Triggered", description: "A random event has started in the world!" })}>
                   Trigger Event
                 </Button>
              </CardFooter>
            </UICard>
          </div>

          {/* Middle Column: Inventory & Upgrades */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="inventory" className="w-full">
              <TabsList className="w-full grid grid-cols-3">
                <TabsTrigger value="inventory">Inventory</TabsTrigger>
                <TabsTrigger value="economy">Economy</TabsTrigger>
                <TabsTrigger value="admin">Admin Panel</TabsTrigger>
              </TabsList>
              
              <TabsContent value="inventory" className="space-y-6 mt-6">
                <CardInventory />
              </TabsContent>
              
              <TabsContent value="economy" className="space-y-6 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BankSystem />
                  <GambleSystem />
                </div>
              </TabsContent>

              <TabsContent value="admin" className="space-y-6 mt-6">
                <AdminEvents />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
