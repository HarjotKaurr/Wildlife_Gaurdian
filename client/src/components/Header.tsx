import { Leaf } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

interface HeaderProps {
  conservationFilter: string;
  habitatFilter: string;
  regionFilter: string;
  onConservationChange: (value: string) => void;
  onHabitatChange: (value: string) => void;
  onRegionChange: (value: string) => void;
}

export function Header({
  conservationFilter,
  habitatFilter,
  regionFilter,
  onConservationChange,
  onHabitatChange,
  onRegionChange,
}: HeaderProps) {
  const { isAuthenticated } = useAuth();

  return (
    <header className="w-full border-b bg-background">
      <div className="container mx-auto px-4 py-6">
        {/* Logo Section */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-3">
            <Leaf className="w-10 h-10 text-[#4a7c59]" />
            <h1 className="text-4xl md:text-5xl font-bold text-center">
              <span className="text-[#4a7c59]">WILDLIFE</span>{" "}
              <span className="text-[#6b4423]">GUARDIAN</span>
            </h1>
            <Leaf className="w-10 h-10 text-[#6b4423]" />
          </div>
        </div>

        {/* Filters and Auth Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <Select value={conservationFilter} onValueChange={onConservationChange}>
              <SelectTrigger className="w-[200px]" data-testid="filter-conservation-status">
                <SelectValue placeholder="Conservation Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Critically Endangered">Critically Endangered</SelectItem>
                <SelectItem value="Endangered">Endangered</SelectItem>
                <SelectItem value="Vulnerable">Vulnerable</SelectItem>
                <SelectItem value="Near Threatened">Near Threatened</SelectItem>
              </SelectContent>
            </Select>

            <Select value={habitatFilter} onValueChange={onHabitatChange}>
              <SelectTrigger className="w-[180px]" data-testid="filter-habitat-type">
                <SelectValue placeholder="Habitat Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Habitats</SelectItem>
                <SelectItem value="Savanna">Savanna</SelectItem>
                <SelectItem value="Forest">Forest</SelectItem>
                <SelectItem value="Ocean">Ocean/Marine</SelectItem>
                <SelectItem value="Arctic">Arctic</SelectItem>
                <SelectItem value="Mountain">Mountain</SelectItem>
              </SelectContent>
            </Select>

            <Select value={regionFilter} onValueChange={onRegionChange}>
              <SelectTrigger className="w-[180px]" data-testid="filter-region">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="Africa">Africa</SelectItem>
                <SelectItem value="Asia">Asia</SelectItem>
                <SelectItem value="Americas">Americas</SelectItem>
                <SelectItem value="Arctic">Arctic</SelectItem>
                <SelectItem value="Oceania">Oceania</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Login/Logout Button */}
          <div>
            {isAuthenticated ? (
              <Button
                variant="outline"
                onClick={async () => {
                  await fetch('/api/auth/logout', {
                    method: 'POST',
                    credentials: 'include'
                  });
                  window.location.href = '/';
                }}
                data-testid="button-logout"
              >
                Log Out
              </Button>
            ) : (
              <Button
                onClick={() => window.location.href = '/api/login'}
                data-testid="button-login"
              >
                Log In / Register
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
