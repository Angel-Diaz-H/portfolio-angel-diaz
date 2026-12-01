import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.ComponentProps<"div"> {
  borderAnimation?: boolean;
  /** Clases extra para la superficie interna cuando `borderAnimation` está activo. */
  innerClassName?: string;
}

function Card({
  className,
  borderAnimation,
  innerClassName,
  ...props
}: CardProps) {
  if (borderAnimation) {
    return (
      <div
        className={cn(
          // Añadimos 'flex' y dejamos el fondo transparente por defecto para eliminar el "margen" gris
          "group relative flex overflow-hidden rounded-[24px] bg-transparent p-px",
          className,
        )}
      >
        <div className="absolute top-1/2 left-1/2 aspect-square min-h-[max(300%,600px)] min-w-[max(300%,600px)] -translate-x-1/2 -translate-y-1/2 animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_88%,#38bdf8_98%,transparent_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div
          data-slot="card"
          // Cambiamos h-full por flex-1 para que rellene el contenedor milimétricamente
          className={cn(
            "bg-card text-card-foreground relative z-10 flex w-full flex-1 flex-col gap-6 rounded-[23px] border-none py-6 shadow-sm",
            innerClassName,
          )}
          {...props}
        />
      </div>
    );
  }

  return (
    <div
      data-slot="card"
      className={cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border-none py-6 shadow-sm",
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("leading-none font-semibold", className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
