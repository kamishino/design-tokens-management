import { HexColorPicker } from "react-colorful";
import {
  Box,
  VStack,
  HStack,
  Text,
  Heading,
  Badge,
  Tabs,
  Input,
  Center,
} from "@chakra-ui/react";
import { useState, useMemo, memo, useEffect, type RefObject } from "react";
import { isOutofGamut, getContrastMetrics } from "../../../utils/colors";
import baseColors from "../../../../tokens/global/base/colors.json";
import { PrecisionSlider } from "../../ui/precision-slider";
import { useColorSync } from "../../../hooks/useColorSync";
import { useRecentColors } from "../../../hooks/useRecentColors";
import { hslToHex, oklchToHex } from "../../../utils/colors";
import { LuPencil } from "react-icons/lu";

interface StudioColorPickerProps {
  color: string;
  onChange: (hex: string) => void;
  label: string;
  variant?: "compact" | "expanded" | "button";
  containerRef?: RefObject<HTMLElement | null>;
}

export const StudioColorPicker = memo(
  ({
    color,
    onChange,
    label,
    variant = "compact",
    containerRef,
  }: StudioColorPickerProps) => {
    const { coords, updateFromHex, updateFromHSL, updateFromOklch } =
      useColorSync(color);
    const { addColor } = useRecentColors(20);
    const [search, setSearch] = useState("");
    const [hexInput, setHexInput] = useState(color.toUpperCase());

    useEffect(() => {
      setHexInput(color.toUpperCase());
    }, [color]);

    const contrast = getContrastMetrics(color, "#ffffff");
    const outOfGamut = coords?.oklch
      ? isOutofGamut("oklch", coords.oklch)
      : false;

    const hslHueGradient = useMemo(() => {
      const stops = [0, 60, 120, 180, 240, 300, 360].map((h) =>
        hslToHex(h, coords.hsl.s, coords.hsl.l),
      );
      return `linear-gradient(to right, ${stops.join(", ")})`;
    }, [coords.hsl.s, coords.hsl.l]);

    const hslSatGradient = useMemo(() => {
      const stops = [0, 20, 40, 60, 80, 100].map((s) =>
        hslToHex(coords.hsl.h, s, coords.hsl.l),
      );
      return `linear-gradient(to right, ${stops.join(", ")})`;
    }, [coords.hsl.h, coords.hsl.l]);

    const hslLightGradient = useMemo(() => {
      const stops = [0, 20, 40, 60, 80, 100].map((l) =>
        hslToHex(coords.hsl.h, coords.hsl.s, l),
      );
      return `linear-gradient(to right, ${stops.join(", ")})`;
    }, [coords.hsl.h, coords.hsl.s]);

    const oklchLightGradient = useMemo(() => {
      const stops = [0, 0.25, 0.5, 0.75, 1].map((l) =>
        oklchToHex(l, coords.oklch.c, coords.oklch.h),
      );
      return `linear-gradient(to right, ${stops.join(", ")})`;
    }, [coords.oklch.c, coords.oklch.h]);

    const oklchChromaGradient = useMemo(() => {
      const stops = [0, 0.1, 0.2, 0.3, 0.4].map((c) =>
        oklchToHex(coords.oklch.l, c, coords.oklch.h),
      );
      return `linear-gradient(to right, ${stops.join(", ")})`;
    }, [coords.oklch.l, coords.oklch.h]);

    const oklchHueGradient = useMemo(() => {
      const stops = [0, 60, 120, 180, 240, 300, 360].map((h) =>
        oklchToHex(coords.oklch.l, coords.oklch.c, h),
      );
      return `linear-gradient(to right, ${stops.join(", ")})`;
    }, [coords.oklch.l, coords.oklch.c]);

    const handleHexSubmit = () => {
      if (/^#[0-9A-F]{6}$/i.test(hexInput)) {
        updateFromHex(hexInput);
        onChange(hexInput);
        addColor(hexInput);
      } else {
        setHexInput(color.toUpperCase());
      }
    };

    if (variant === "button") {
      return (
        <Box w="full">
          <Center
            w="full"
            h="60px"
            bg={color}
            borderRadius="md"
            cursor="pointer"
            border="1px solid"
            borderColor="blackAlpha.100"
            position="relative"
            overflow="hidden"
            _hover={{ transform: "scale(1.02)" }}
            transition="all 0.2s"
          >
            <Text
              fontSize="xs"
              fontWeight="bold"
              color={contrast.wcag >= 4.5 ? "white" : "black"}
              textTransform="uppercase"
            >
              {color}
            </Text>
          </Center>
          <Text
            mt={1}
            fontSize="xs"
            fontWeight="bold"
            color="gray.600"
            textAlign="center"
          >
            {label}
          </Text>
        </Box>
      );
    }

    return (
      <VStack gap={6} align="stretch" w="full">
        {/* Header */}
        <HStack justify="space-between" align="center">
          <HStack gap={3}>
            <Box
              w="32px"
              h="32px"
              bg={color}
              borderRadius="lg"
              boxShadow="sm"
              border="1px solid"
              borderColor="blackAlpha.100"
            />
            <VStack align="start" gap={0}>
              <Text fontSize="xs" fontWeight="bold" color="gray.500">
                {label}
              </Text>
              <HStack gap={2}>
                <Input
                  variant="flushed"
                  size="xs"
                  value={hexInput}
                  onChange={(e) => setHexInput(e.target.value)}
                  onBlur={handleHexSubmit}
                  onKeyDown={(e) => e.key === "Enter" && handleHexSubmit()}
                  w="60px"
                  fontFamily="mono"
                  fontWeight="bold"
                  p={0}
                  h="auto"
                />
                <LuPencil size={10} color="gray" />
              </HStack>
            </VStack>
          </HStack>

          <VStack align="end" gap={0}>
            <Badge
              colorScheme={contrast.isAccessible ? "green" : "red"}
              variant="solid"
              size="sm"
              borderRadius="full"
              px={2}
            >
              {contrast.wcag.toFixed(2)} : 1
            </Badge>
            {outOfGamut && (
              <Text fontSize="9px" color="orange.500" fontWeight="bold">
                P3 GAMUT
              </Text>
            )}
          </VStack>
        </HStack>

        {/* Main Editor */}
        <VStack gap={6}>
          <Box w="full">
            <HexColorPicker
              color={color}
              onChange={(c) => {
                updateFromHex(c);
                onChange(c);
              }}
              style={{ width: "100%", height: "160px", borderRadius: "12px" }}
            />
          </Box>

          <Tabs.Root defaultValue="oklch" w="full">
            <Tabs.List bg="gray.100" p={1} borderRadius="lg" mb={4}>
              <Tabs.Trigger
                value="oklch"
                flex={1}
                py={1}
                fontSize="xs"
                _selected={{ bg: "white", shadow: "xs" }}
                borderRadius="md"
              >
                OKLCH
              </Tabs.Trigger>
              <Tabs.Trigger
                value="hsl"
                flex={1}
                py={1}
                fontSize="xs"
                _selected={{ bg: "white", shadow: "xs" }}
                borderRadius="md"
              >
                HSL
              </Tabs.Trigger>
              <Tabs.Trigger
                value="palettes"
                flex={1}
                py={1}
                fontSize="xs"
                _selected={{ bg: "white", shadow: "xs" }}
                borderRadius="md"
              >
                TOKENS
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="oklch">
              <VStack gap={4}>
                <PrecisionSlider
                  label="Lightness"
                  value={coords.oklch.l}
                  min={0}
                  max={1}
                  step={0.01}
                  trackColor={oklchLightGradient}
                  onChange={(v) => {
                    updateFromOklch(v, coords.oklch.c, coords.oklch.h);
                    onChange(oklchToHex(v, coords.oklch.c, coords.oklch.h));
                  }}
                />
                <PrecisionSlider
                  label="Chroma"
                  value={coords.oklch.c}
                  min={0}
                  max={0.4}
                  step={0.001}
                  trackColor={oklchChromaGradient}
                  onChange={(v) => {
                    updateFromOklch(coords.oklch.l, v, coords.oklch.h);
                    onChange(oklchToHex(coords.oklch.l, v, coords.oklch.h));
                  }}
                />
                <PrecisionSlider
                  label="Hue"
                  value={coords.oklch.h}
                  min={0}
                  max={360}
                  step={1}
                  trackColor={oklchHueGradient}
                  onChange={(v) => {
                    updateFromOklch(coords.oklch.l, coords.oklch.c, v);
                    onChange(oklchToHex(coords.oklch.l, coords.oklch.c, v));
                  }}
                />
              </VStack>
            </Tabs.Content>

            <Tabs.Content value="hsl">
              <VStack gap={4}>
                <PrecisionSlider
                  label="Hue"
                  value={coords.hsl.h}
                  min={0}
                  max={360}
                  step={1}
                  trackColor={hslHueGradient}
                  onChange={(v) => {
                    updateFromHSL(v, coords.hsl.s, coords.hsl.l);
                    onChange(hslToHex(v, coords.hsl.s, coords.hsl.l));
                  }}
                />
                <PrecisionSlider
                  label="Saturation"
                  value={coords.hsl.s}
                  min={0}
                  max={100}
                  step={1}
                  trackColor={hslSatGradient}
                  onChange={(v) => {
                    updateFromHSL(coords.hsl.h, v, coords.hsl.l);
                    onChange(hslToHex(coords.hsl.h, v, coords.hsl.l));
                  }}
                />
                <PrecisionSlider
                  label="Lightness"
                  value={coords.hsl.l}
                  min={0}
                  max={100}
                  step={1}
                  trackColor={hslLightGradient}
                  onChange={(v) => {
                    updateFromHSL(coords.hsl.h, coords.hsl.s, v);
                    onChange(hslToHex(coords.hsl.h, coords.hsl.s, v));
                  }}
                />
              </VStack>
            </Tabs.Content>

            <Tabs.Content value="palettes">
              <VStack align="stretch" gap={3} maxH="200px" overflowY="auto">
                <Input
                  size="xs"
                  placeholder="Seach base tokens..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {Object.entries(baseColors).map(([key, value]) => {
                  if (
                    typeof value === "string" &&
                    key.toLowerCase().includes(search.toLowerCase())
                  ) {
                    return (
                      <HStack
                        key={key}
                        cursor="pointer"
                        _hover={{ bg: "gray.50" }}
                        p={1}
                        borderRadius="md"
                        onClick={() => {
                          updateFromHex(value);
                          onChange(value);
                          addColor(value);
                        }}
                      >
                        <Box
                          w="16px"
                          h="16px"
                          borderRadius="full"
                          bg={value}
                          border="1px solid"
                          borderColor="blackAlpha.100"
                        />
                        <Text fontSize="xs" fontFamily="mono">
                          {key}
                        </Text>
                      </HStack>
                    );
                  }
                  // Handle nested objects if necessary, assuming flat baseColors for now or specific structure
                  if (typeof value === "object") {
                    return Object.entries(value).map(([subKey, subVal]) => {
                      if (
                        typeof subVal === "string" &&
                        subKey.toLowerCase().includes(search.toLowerCase())
                      ) {
                        return (
                          <HStack
                            key={`${key}-${subKey}`}
                            cursor="pointer"
                            _hover={{ bg: "gray.50" }}
                            p={1}
                            borderRadius="md"
                            onClick={() => {
                              updateFromHex(subVal);
                              onChange(subVal);
                              addColor(subVal);
                            }}
                          >
                            <Box
                              w="16px"
                              h="16px"
                              borderRadius="full"
                              bg={subVal}
                              border="1px solid"
                              borderColor="blackAlpha.100"
                            />
                            <Text fontSize="xs" fontFamily="mono">
                              {key}.{subKey}
                            </Text>
                          </HStack>
                        );
                      }
                      return null;
                    });
                  }
                  return null;
                })}
              </VStack>
            </Tabs.Content>
          </Tabs.Root>
        </VStack>
      </VStack>
    );
  },
);
