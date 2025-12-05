"use client";

import { useActionState } from "react";
import { authenticate } from "@/app/actions";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { AlertCircle, ArrowRight, AtSign, Key } from "lucide-react";

export default function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined
  );

  return (
    <Card className="w-full max-w-sm mx-auto">
      <CardHeader>
        <h1 className="text-2xl font-semibold leading-none text-foreground">
          Connexion
        </h1>
        <CardDescription className="text-muted-foreground">
          Connectez-vous pour continuer.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <div className="relative">
              <Input
                id="email"
                type="email"
                name="email"
                placeholder="Entrez votre adresse email"
                required
                className="pl-10"
              />
              <AtSign className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Mot de passe</FieldLabel>
            <div className="relative">
              <Input
                id="password"
                type="password"
                name="password"
                placeholder="Entrez votre mot de passe"
                required
                minLength={6}
                className="pl-10"
              />
              <Key className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </Field>

          <input type="hidden" name="redirectTo" value={callbackUrl} />

          {errorMessage && (
            <div
              className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-md"
              aria-live="polite"
            >
              <AlertCircle className="h-4 w-4" />
              <p>{errorMessage}</p>
            </div>
          )}

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Connexion..." : "Se connecter"}
            {!isPending && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          Pas encore de compte ?{" "}
          <Link
            href="/register"
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/90"
          >
            S&apos;inscrire
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
