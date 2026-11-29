import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"

const PARTS = [
  <AnatomyPart name="Item">
    One view of the set. Items out of view wait behind the buttons.
  </AnatomyPart>,
  <AnatomyPart name="Previous button">Moves back one item.</AnatomyPart>,
  <AnatomyPart name="Next button">Moves forward one item.</AnatomyPart>,
]

const tile = (label: string) => (
  <div className="flex aspect-video items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground">
    {label}
  </div>
)

const row = (
  <div className="px-14">
    <Carousel className="w-48">
      <CarouselContent>
        {["Statement", "Contract", "Invoice"].map((name) => (
          <CarouselItem key={name}>{tile(name)}</CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  </div>
)

export const carouselExamples = {
  Orientations: (
    <LiveOptions
      items={{
        horizontal: row,
        vertical: (
          <div className="py-12">
            <Carousel orientation="vertical" className="w-32">
              <CarouselContent className="h-20">
                {["Statement", "Contract", "Invoice"].map((name) => (
                  <CarouselItem key={name}>{tile(name)}</CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      zoom={1}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=carousel-item]", side: "top" },
        2: { selector: "[data-slot=carousel-previous]", side: "left" },
        3: { selector: "[data-slot=carousel-next]", side: "right" },
      }}
    >
      {row}
    </Anatomy>
  ),
  "Keep what people must read out of a carousel": (
    <DoDont
      good={row}
      goodNote="Previews of a record's files."
      bad={
        <div className="px-14">
          <Carousel className="w-48">
            <CarouselContent>
              {["Send the pricing proposal", "Review the agreement"].map(
                (name) => (
                  <CarouselItem key={name}>
                    <Item variant="outline">
                      <ItemContent>
                        <ItemTitle>{name}</ItemTitle>
                        <ItemDescription>Due Friday</ItemDescription>
                      </ItemContent>
                    </Item>
                  </CarouselItem>
                )
              )}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      }
      badNote="Tasks one at a time, with the rest out of view."
    />
  ),
}
