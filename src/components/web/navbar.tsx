import { Link } from "@tanstack/react-router";
import { buttonVariants } from "../ui/button";
import { ModeToggle } from "./theme-toggle";

export const Navbar = () => {
	return (
		<div className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
				<div className="flex items-center gap-2">
					<img
						alt="Tanstack Start Logo"
						className="size-9"
						src="/tanstack-circle-logo.png"
					/>
					<h1 className="font-semibold text-lg">TanStack Start</h1>
				</div>

				<div className="flex items-center gap-3">
					<ModeToggle />
					<Link
						className={buttonVariants({ variant: "secondary" })}
						to="/login"
					>
						Login
					</Link>
					<Link className={buttonVariants()} to="/signup">
						Sign Up
					</Link>
				</div>
			</div>
		</div>
	);
};
