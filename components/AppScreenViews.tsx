import {
  Bell,
  ChevronRight,
  Compass,
  HeartHandshake,
  Home,
  Leaf,
  MapPin,
  MessageCircle,
  Package,
  Search,
  Send,
  ShieldCheck,
  Sprout,
  Star,
  Tractor,
  User,
  Wallet,
  Wheat,
} from 'lucide-react';
import { GENERATED_IMAGES } from '../data/marketplaceData';

interface AppScreenProps {
  screenId: 'home' | 'categories' | 'listing' | 'chat-wallet';
}

export function AppScreenView({ screenId }: AppScreenProps) {
  if (screenId === 'home') {
    return (
      <div className="flex flex-col h-full bg-[#fafbf8] text-foreground">
        <div className="px-4 pt-1 pb-3 border-b border-border/70">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-medium text-muted-foreground">
                Agricultural Hub
              </p>
              <p className="font-display text-sm font-bold text-foreground">
                EmilyAgros
              </p>
            </div>
            <div className="h-7 w-7 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </div>
          <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-border bg-white px-2.5 py-1.5 text-[11px] text-muted-foreground">
            <Search className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span className="truncate">Search cattle, feed, maize...</span>
          </div>
        </div>

        <div className="flex-1 overflow-hidden px-4 py-3 space-y-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-foreground">Featured Samples</span>
            <span className="font-medium text-primary">Explore</span>
          </div>

          <div className="rounded-xl overflow-hidden border border-border bg-white shadow-xs">
            <div className="h-24 w-full overflow-hidden bg-muted">
              <img
                src={GENERATED_IMAGES.livestockCattle}
                alt="Friesian dairy cattle sample"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-2.5">
              <p className="text-[10px] font-medium text-primary">
                Livestock · Nakuru
              </p>
              <p className="text-xs font-bold text-foreground truncate">
                Friesian Dairy Heifer Lot
              </p>
              <div className="mt-1 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tabular-nums text-foreground">
                  $1,150
                </span>
                <span className="text-[10px] text-muted-foreground">
                  Samuel K.
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-border bg-white p-2">
              <div className="h-14 rounded-md overflow-hidden bg-muted mb-1.5">
                <img
                  src={GENERATED_IMAGES.freshProduce}
                  alt="Tomatoes and maize sample"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-[11px] font-semibold truncate">Vine Tomatoes</p>
              <p className="font-mono text-[10px] font-semibold text-primary tabular-nums">
                $42 / crate
              </p>
            </div>
            <div className="rounded-lg border border-border bg-white p-2">
              <div className="h-14 rounded-md overflow-hidden bg-muted mb-1.5">
                <img
                  src={GENERATED_IMAGES.poultryFeed}
                  alt="Poultry and grain feed sample"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-[11px] font-semibold truncate">Layer Mash 50kg</p>
              <p className="font-mono text-[10px] font-semibold text-primary tabular-nums">
                $34 / sack
              </p>
            </div>
          </div>
        </div>

        <MobileBottomNav active="home" />
      </div>
    );
  }

  if (screenId === 'categories') {
    const miniCategories = [
      { name: 'Livestock', icon: Tractor, tone: 'bg-primary/10 text-primary' },
      { name: 'Animal Feeds', icon: Wheat, tone: 'bg-secondary/15 text-secondary' },
      { name: 'Vet Medicines', icon: ShieldCheck, tone: 'bg-primary/10 text-primary' },
      { name: 'Fruits & Veg', icon: Leaf, tone: 'bg-secondary/15 text-secondary' },
      { name: 'Farm Produce', icon: Sprout, tone: 'bg-primary/10 text-primary' },
      { name: 'Mating Services', icon: HeartHandshake, tone: 'bg-secondary/15 text-secondary' },
      { name: 'Agri Supplies', icon: Package, tone: 'bg-primary/10 text-primary' },
      { name: 'Other Goods', icon: Compass, tone: 'bg-secondary/15 text-secondary' },
    ];

    return (
      <div className="flex flex-col h-full bg-[#fafbf8] text-foreground">
        <div className="px-4 pt-1 pb-3 border-b border-border/70">
          <p className="text-[10px] font-medium text-primary">Directory</p>
          <p className="font-display text-sm font-bold text-foreground">
            Browse Categories
          </p>
        </div>

        <div className="flex-1 overflow-hidden px-4 py-3">
          <div className="grid grid-cols-2 gap-2">
            {miniCategories.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.name}
                  className="rounded-xl border border-border bg-white p-2.5 flex flex-col justify-between gap-2"
                >
                  <div
                    className={`h-7 w-7 rounded-lg flex items-center justify-center ${item.tone}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-semibold leading-tight text-foreground">
                      {item.name}
                    </span>
                    <ChevronRight
                      className="h-3 w-3 text-muted-foreground shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <MobileBottomNav active="categories" />
      </div>
    );
  }

  if (screenId === 'listing') {
    return (
      <div className="flex flex-col h-full bg-[#fafbf8] text-foreground">
        <div className="relative h-40 w-full overflow-hidden bg-muted shrink-0">
          <img
            src={GENERATED_IMAGES.livestockCattle}
            alt="Dairy heifer listing detail"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          <div className="absolute bottom-2.5 left-3 right-3 text-white">
            <p className="text-[10px] font-medium text-white/85">
              Livestock & Animals · Sample
            </p>
            <p className="font-display text-sm font-bold leading-snug">
              In-Calf Friesian Dairy Heifer
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-hidden px-4 py-3 space-y-3">
          <div className="flex items-baseline justify-between border-b border-border/70 pb-2.5">
            <div>
              <span className="font-mono text-base font-bold tabular-nums text-primary">
                $1,150
              </span>
              <span className="ml-1 text-[10px] text-muted-foreground">
                / head
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
              <MapPin className="h-3 w-3 text-secondary" aria-hidden="true" />
              Nakuru Highlands
            </span>
          </div>

          <div className="rounded-xl border border-border bg-white p-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                SK
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Samuel Kiprop</p>
                <p className="text-[10px] text-muted-foreground">
                  240 followers · 38 reviews
                </p>
              </div>
            </div>
            <div className="flex items-center gap-0.5 text-secondary">
              <Star className="h-3 w-3 fill-current" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold text-foreground tabular-nums">
                4.9
              </span>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Pasture-raised dairy herd with feeding schedule ready for review. Message seller to inspect at farm gate.
          </p>

          <div className="pt-1">
            <div className="w-full rounded-lg bg-primary text-white py-2 text-center text-xs font-semibold flex items-center justify-center gap-1.5">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Message Seller
            </div>
          </div>
        </div>

        <MobileBottomNav active="home" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#fafbf8] text-foreground">
      <div className="px-4 pt-1 pb-3 border-b border-border/70 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-medium text-primary">Seller Inbox</p>
          <p className="font-display text-sm font-bold text-foreground">
            David Omondi
          </p>
        </div>
        <div className="rounded-lg bg-primary/10 px-2 py-1 text-right">
          <p className="text-[9px] text-muted-foreground">Wallet Balance</p>
          <p className="font-mono text-[11px] font-bold text-primary tabular-nums">
            $480.00
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-hidden px-3.5 py-3 space-y-2.5">
        <div className="rounded-lg border border-border bg-white p-2 flex items-center gap-2">
          <img
            src={GENERATED_IMAGES.poultryFeed}
            alt="Feed sack thumbnail"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-md object-cover shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold truncate">
              Fortified Grain Feed (50kg)
            </p>
            <p className="font-mono text-[10px] text-primary font-semibold tabular-nums">
              $34 / sack · Thika
            </p>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <div className="max-w-[85%] rounded-xl rounded-tl-xs bg-muted px-3 py-2 text-[11px] text-foreground leading-snug">
            Hello! Are 20 sacks of layer mash available for Friday pickup?
          </div>
          <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-xs bg-primary px-3 py-2 text-[11px] text-white leading-snug">
            Yes, fresh batch milled this morning. At 20 sacks I can do $32 per sack.
          </div>
          <div className="max-w-[85%] rounded-xl rounded-tl-xs bg-muted px-3 py-2 text-[11px] text-foreground leading-snug">
            Great, I will confirm the morning pickup slot in chat.
          </div>
        </div>
      </div>

      <div className="px-3.5 pb-2.5">
        <div className="flex items-center justify-between rounded-lg border border-border bg-white px-2.5 py-1.5 text-[11px] text-muted-foreground">
          <span>Reply to seller...</span>
          <Send className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        </div>
      </div>

      <MobileBottomNav active="chat" />
    </div>
  );
}

function MobileBottomNav({
  active,
}: {
  active: 'home' | 'categories' | 'chat';
}) {
  return (
    <div className="border-t border-border/80 bg-white px-4 py-2 flex items-center justify-between text-[10px] shrink-0">
      <span
        className={`flex flex-col items-center gap-0.5 ${
          active === 'home' ? 'text-primary font-semibold' : 'text-muted-foreground'
        }`}
      >
        <Home className="h-3.5 w-3.5" aria-hidden="true" />
        Feed
      </span>
      <span
        className={`flex flex-col items-center gap-0.5 ${
          active === 'categories'
            ? 'text-primary font-semibold'
            : 'text-muted-foreground'
        }`}
      >
        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
        Browse
      </span>
      <span
        className={`flex flex-col items-center gap-0.5 ${
          active === 'chat' ? 'text-primary font-semibold' : 'text-muted-foreground'
        }`}
      >
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        Chat
      </span>
      <span className="flex flex-col items-center gap-0.5 text-muted-foreground">
        <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
        Wallet
      </span>
      <span className="flex flex-col items-center gap-0.5 text-muted-foreground">
        <User className="h-3.5 w-3.5" aria-hidden="true" />
        Profile
      </span>
    </div>
  );
}
