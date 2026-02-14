import {
  Box,
  VStack,
  HStack,
  Text,
  Heading,
  SimpleGrid,
  Input,
  Button,
  Circle,
} from "@chakra-ui/react";
import { useState, useMemo, useCallback, useEffect } from "react";
import { HexColorPicker } from "react-colorful";
import { oklchToHex, hexToOklch } from "../../../utils/colors";
import { LuDice5 } from "react-icons/lu";
import { Switch } from "../../ui/switch";

const HARMONY_METHODS = [
  { id: "complementary", label: "Complementary" },
  { id: "analogous", label: "Analogous" },
  { id: "triadic", label: "Triadic" },
  { id: "tetradic", label: "Tetradic" },
  { id: "split", label: "Split Comp." },
  { id: "square", label: "Square" },
  { id: "double-split", label: "Double Split" },
  { id: "clash", label: "Clash" },
  { id: "monochromatic", label: "Monochrome" },
  { id: "random", label: "Random Mix" },
];

interface HarmonyLabProps {
  baseColor: string;
  onColorSelect: (color: string) => void;
  onPaletteSelect?: (colors: string[]) => void;
}

export const HarmonyLab = ({
  baseColor,
  onColorSelect,
  onPaletteSelect,
}: HarmonyLabProps) => {
  const [internalColor, setInternalColor] = useState(baseColor);
  const [isVibrant, setIsVibrant] = useState(false);
  const [harmonySwatches, setHarmonySwatches] = useState<string[]>([]);
  const [activeMethod, setActiveMethod] = useState<string | null>(null);

  // Sync internal state when prop changes, unless user is actively interacting
  useEffect(() => {
    setInternalColor(baseColor);
    setHarmonySwatches([]); // Reset swatches when base changes externally
    setActiveMethod(null);
  }, [baseColor]);

  const handleColorChange = (hex: string) => {
    setInternalColor(hex);
  };

  const coords = useMemo(() => {
    try {
      // hexToOklch returns { l, c, h }
      const oklchColor = hexToOklch(internalColor);
      return { oklch: oklchColor };
    } catch {
      return { oklch: { l: 0.5, c: 0.1, h: 0 } };
    }
  }, [internalColor]);

  const generateHarmony = useCallback(
    (method: string) => {
      setActiveMethod(method);
      const { l, c, h } = coords.oklch;
      const offsets: Record<string, number[]> = {
        complementary: [180],
        analogous: [-30, 30],
        triadic: [120, 240],
        tetradic: [60, 180, 240],
        split: [150, 210],
        square: [90, 180, 270],
        "double-split": [30, 150, 210, 330],
        clash: [90],
        monochromatic: [0, 0, 0],
        random: Array.from({ length: 3 }, () => Math.random() * 360),
      };

      const resultHues = offsets[method] || [];

      const colors = resultHues.map((offset) => {
        const nextH = (h + offset + 360) % 360;
        let nextL = l;
        let nextC = c;

        if (method === "monochromatic") {
          nextL = Math.max(0.1, Math.min(0.9, l + (Math.random() - 0.5) * 0.4));
          nextC = Math.max(0, Math.min(0.3, c + (Math.random() - 0.5) * 0.2));
        }

        if (isVibrant) {
          nextL = Math.max(0, Math.min(1, nextL + (Math.random() - 0.5) * 0.1));
          nextC = Math.max(
            0,
            Math.min(0.3, nextC + (Math.random() - 0.5) * 0.05),
          );
        }

        // oklchToHex expects l, c, h
        return oklchToHex(nextL, nextC, nextH);
      });

      setHarmonySwatches(colors);
    },
    [coords.oklch, isVibrant],
  );

  return (
    <Box
      p={4}
      borderRadius="xl"
      border="1px solid"
      borderColor="gray.200"
      bg="white"
    >
      <HStack justify="space-between" mb={4}>
        <HStack gap={2}>
          <Box p={1.5} bg="purple.100" color="purple.600" borderRadius="md">
            <LuDice5 size={16} />
          </Box>
          <Heading size="sm">Harmony Lab</Heading>
        </HStack>
        <HStack gap={2}>
          <Text fontSize="xs" fontWeight="bold" color="gray.400">
            VIBRANT MODE
          </Text>
          <Switch
            size="sm"
            colorPalette="purple"
            checked={isVibrant}
            onCheckedChange={(e) => setIsVibrant(e.checked)}
          />
        </HStack>
      </HStack>

      <HStack
        align="start"
        gap={6}
        flexDirection={{ base: "column", md: "row" }}
      >
        {/* Base Color Control */}
        <VStack w={{ base: "full", md: "200px" }} align="stretch">
          <Text fontSize="xs" fontWeight="bold" color="gray.500" mb={1}>
            BASE COLOR
          </Text>
          <HexColorPicker
            color={internalColor}
            onChange={handleColorChange}
            style={{ width: "100%", height: "120px", borderRadius: "8px" }}
          />
          <Input
            size="xs"
            value={internalColor.toUpperCase()}
            onChange={(e) => handleColorChange(e.target.value)}
            fontFamily="monospace"
            textAlign="center"
            borderRadius="md"
            mt={2}
          />
        </VStack>

        {/* Algorithms */}
        <VStack flex={1} align="stretch" gap={4}>
          <Box>
            <Text fontSize="xs" fontWeight="bold" color="gray.500" mb={2}>
              GENERATION METHOD
            </Text>
            <SimpleGrid columns={{ base: 2, sm: 3, lg: 5 }} gap={2}>
              {HARMONY_METHODS.map((m) => (
                <Button
                  key={m.id}
                  size="xs"
                  variant={activeMethod === m.id ? "solid" : "outline"}
                  colorPalette={activeMethod === m.id ? "purple" : "gray"}
                  onClick={() => generateHarmony(m.id)}
                  fontSize="xs"
                  borderRadius="md"
                >
                  {m.label}
                </Button>
              ))}
            </SimpleGrid>
          </Box>

          {/* Results */}
          <Box
            p={4}
            bg="gray.50"
            borderRadius="lg"
            minH="80px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            border="1px dashed"
            borderColor="gray.200"
          >
            {harmonySwatches.length > 0 ? (
              <HStack gap={4} flexWrap="wrap" justify="center">
                {/* Base reference */}
                <VStack gap={1}>
                  <Circle
                    size="40px"
                    bg={internalColor}
                    boxShadow="md"
                    border="2px solid white"
                  />
                  <Text fontSize="xs" fontWeight="bold" color="gray.500">
                    Base
                  </Text>
                </VStack>

                <Box w="1px" h="40px" bg="gray.300" mx={2} />

                {harmonySwatches.map((c, i) => (
                  <VStack key={`${c}-${i}`} gap={1}>
                    <Circle
                      size="40px"
                      bg={c}
                      cursor="pointer"
                      boxShadow="md"
                      border="2px solid white"
                      _hover={{
                        transform: "scale(1.1)",
                        ring: "2px",
                        ringColor: "purple.400",
                      }}
                      transition="all 0.2s"
                      onClick={() => onColorSelect(c)}
                      title="Click to use this color"
                    />
                    <Text fontSize="xs" fontFamily="monospace" color="gray.600">
                      {c.toUpperCase()}
                    </Text>
                  </VStack>
                ))}
              </HStack>
            ) : (
              <Text fontSize="sm" color="gray.400">
                Select a method to generate harmonies
              </Text>
            )}
          </Box>

          {harmonySwatches.length > 0 && onPaletteSelect && (
            <Button
              size="sm"
              colorPalette="blue"
              variant="subtle"
              w="full"
              onClick={() =>
                onPaletteSelect([internalColor, ...harmonySwatches])
              }
            >
              Apply Palette to Theme
            </Button>
          )}
        </VStack>
      </HStack>
    </Box>
  );
};
