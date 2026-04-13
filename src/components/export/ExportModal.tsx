import {
  Box,
  Text,
  VStack,
  Heading,
  Badge,
  HStack,
  IconButton,
  Portal,
  Flex,
} from "@chakra-ui/react";
import { useState, useMemo } from "react";
import { useGlobalTokens } from "../../hooks/useGlobalTokens";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";
import {
  LuX,
  LuDatabase,
  LuCopy,
  LuCheck,
  LuLayoutDashboard,
  LuDownload,
  LuBoxes,
} from "react-icons/lu";
import { Button } from "../ui/button";
import type { Manifest } from "../../schemas/manifest";
import type { TokenDoc } from "../../utils/token-parser";
import {
  downloadJson,
} from "../../utils/exporters/figma-tokens";
import { getProjectBrand, getProjectSourceRoot } from "../../utils/project-manifest";
import {
  getTokensStudioBundle,
  getTokensStudioSets,
  type TokensStudioExportProfile,
  type TokensStudioSet,
} from "../../utils/tokens-studio-sets";
import { FigmaExportPanel } from "./FigmaExportPanel";

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  manifest: Manifest | null;
  initialTokens?: TokenDoc[];
}

interface ExportProjectEntry {
  key: string;
  client: string;
  brand: string;
  project: string;
  sourceRoot: string;
}

interface ExportBrandGroup {
  id: string;
  projects: ExportProjectEntry[];
}

export const ExportModal = ({
  isOpen,
  onClose,
  manifest,
  initialTokens,
}: ExportModalProps) => {
  const [activeTab, setActiveTab] = useState<"studio" | "figma">("studio");
  const [selectedTarget, setSelectedTarget] = useState<string>("global");
  const [studioProfile, setStudioProfile] =
    useState<TokensStudioExportProfile>("simple");
  const [selectedSetName, setSelectedSetName] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const {
    globalTokens: loadedGlobalTokens,
    loading: tokensLoading,
  } = useGlobalTokens({
    enabled: isOpen && !initialTokens,
  });
  const globalTokens = initialTokens ?? loadedGlobalTokens;

  const projectsByClient = useMemo(() => {
    const grouped = new Map<string, Map<string, ExportProjectEntry[]>>();

    Object.entries(manifest?.projects ?? {}).forEach(([key, proj]) => {
      const clientGroups = grouped.get(proj.client) ?? new Map<string, ExportProjectEntry[]>();
      const brand = getProjectBrand(proj);
      const brandProjects = clientGroups.get(brand) ?? [];

      brandProjects.push({
        key,
        client: proj.client,
        brand,
        project: proj.project || proj.name,
        sourceRoot: getProjectSourceRoot(proj),
      });

      clientGroups.set(brand, brandProjects);
      grouped.set(proj.client, clientGroups);
    });

    return Array.from(grouped.entries())
      .map(([client, brandGroups]) => ({
        client,
        brands: Array.from(brandGroups.entries())
          .map(([brand, projects]) => ({
            id: brand,
            projects: [...projects].sort((a, b) => a.project.localeCompare(b.project)),
          }))
          .sort((a, b) => a.id.localeCompare(b.id)),
      }))
      .sort((a, b) => a.client.localeCompare(b.client));
  }, [manifest]);

  const tokenStudioSets = useMemo(
    () => getTokensStudioSets(globalTokens, selectedTarget, studioProfile),
    [globalTokens, selectedTarget, studioProfile],
  );
  const tokenStudioBundle = useMemo(
    () => getTokensStudioBundle(globalTokens, selectedTarget, studioProfile),
    [globalTokens, selectedTarget, studioProfile],
  );

  const studioProfileLabel =
    studioProfile === "simple" ? "Simple" : "Detailed";
  const studioPanelTitle =
    studioProfile === "simple" ? "Figma-Friendly Sets" : "Detailed Source Sets";
  const studioPanelDescription =
    studioProfile === "simple"
      ? "Use the simplified set package for Tokens Studio when designers need a small, override-friendly stack instead of every authored file."
      : "Use the detailed package when you need one set per authored file and want the full source-level layering visible in Tokens Studio.";
  const primaryDownloadLabel =
    studioProfile === "simple"
      ? "Download Tokens Studio File"
      : "Download Detailed Tokens File";

  const resolvedSetName =
    tokenStudioSets.some((set) => set.name === selectedSetName)
      ? selectedSetName
      : tokenStudioSets[0]?.name || "";

  const activeTokenSet = useMemo(
    () =>
      tokenStudioSets.find((set) => set.name === resolvedSetName) ??
      tokenStudioSets[0] ??
      null,
    [resolvedSetName, tokenStudioSets],
  );

  const handleCopy = () => {
    if (!activeTokenSet) return;
    navigator.clipboard.writeText(activeTokenSet.json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCurrent = () => {
    if (!activeTokenSet) return;
    downloadJson(activeTokenSet.downloadName, activeTokenSet.json);
  };

  const handleDownloadStudioFile = () => {
    downloadJson(tokenStudioBundle.downloadName, tokenStudioBundle.json);
  };

  const handleDownloadSetPackage = () => {
    tokenStudioSets.forEach((set, index) => {
      setTimeout(() => {
        downloadJson(set.downloadName, set.json);
      }, index * 100);
    });
  };

  if (!isOpen || !manifest) return null;

  return (
    <Portal>
      <Box
        position="fixed"
        inset={0}
        bg="blackAlpha.700"
        backdropFilter="blur(8px)"
        zIndex={4000}
        display="flex"
        alignItems="center"
        justifyContent="center"
        onClick={onClose}
        p={4}
      >
        <Box
          bg="white"
          borderRadius="3xl"
          boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.5)"
          w="full"
          maxW="1200px"
          h="90vh"
          display="flex"
          flexDirection="column"
          overflow="hidden"
          onClick={(e) => e.stopPropagation()}
          border="1px solid"
          borderColor="whiteAlpha.200"
        >
          {/* HEADER + TAB BAR */}
          <Box p={6} borderBottom="1px solid" borderColor="gray.100">
            <HStack justify="space-between" mb={4}>
              <VStack align="start" gap={0}>
                <Heading size="md" fontWeight="black" letterSpacing="tight">
                  Export Tokens
                </Heading>
                <Text fontSize="xs" color="gray.500" fontWeight="medium">
                  Choose your target format
                </Text>
              </VStack>
              <IconButton
                variant="ghost"
                aria-label="Close"
                size="sm"
                onClick={onClose}
                borderRadius="full"
                _hover={{ bg: "gray.100" }}
              >
                <LuX />
              </IconButton>
            </HStack>

            {/* Tab Bar */}
            <HStack gap={0} borderBottom="2px solid" borderColor="gray.100">
              {[
                {
                  id: "studio" as const,
                  label: "Tokens Studio",
                  icon: <LuDatabase size={13} />,
                },
                {
                  id: "figma" as const,
                  label: "Figma Variables",
                  icon: <LuBoxes size={13} />,
                },
              ].map((tab) => (
                <HStack
                  key={tab.id}
                  as="button"
                  px={4}
                  py={2}
                  gap={1.5}
                  fontSize="12px"
                  fontWeight={activeTab === tab.id ? "700" : "500"}
                  color={activeTab === tab.id ? "blue.600" : "gray.400"}
                  borderBottom="2px solid"
                  borderColor={
                    activeTab === tab.id ? "blue.500" : "transparent"
                  }
                  mb="-2px"
                  cursor="pointer"
                  onClick={() => setActiveTab(tab.id)}
                  _hover={{
                    color: activeTab === tab.id ? "blue.600" : "gray.600",
                  }}
                  transition="all 0.1s"
                >
                  {tab.icon}
                  <Text fontSize="12px">{tab.label}</Text>
                </HStack>
              ))}
            </HStack>
          </Box>

          {/* ── FIGMA VARIABLES TAB ───────────────────────────────────── */}
          {activeTab === "figma" && (
            <Box flex={1} overflowY="auto">
              <FigmaExportPanel />
            </Box>
          )}

          {/* ── TOKENS STUDIO TAB ────────────────────────────────────── */}
          {activeTab === "studio" && (
            <Flex flex={1} overflow="hidden">
              {/* LEFT: SELECTION */}
              <Box
                w="380px"
                minW="380px"
                flexShrink={0}
                p={6}
                overflowY="auto"
                borderRight="1px solid"
                borderColor="gray.100"
                bg="gray.50/50"
              >
                <VStack align="stretch" gap={6}>
                  {/* Global */}
                  <VStack align="stretch" gap={2}>
                    <Text
                      fontSize="10px"
                      fontWeight="black"
                      color="gray.400"
                      textTransform="uppercase"
                      letterSpacing="widest"
                    >
                      Foundational Context
                    </Text>
                    <Box
                      p={4}
                      borderRadius="2xl"
                      border="1px solid"
                      transition="all 0.2s"
                      borderColor={
                        selectedTarget === "global" ? "blue.400" : "gray.200"
                      }
                      bg={selectedTarget === "global" ? "blue.500" : "white"}
                      color={selectedTarget === "global" ? "white" : "inherit"}
                      boxShadow={selectedTarget === "global" ? "lg" : "sm"}
                      cursor="pointer"
                      _hover={{
                        transform: "translateY(-1px)",
                        boxShadow: "md",
                      }}
                      onClick={() => setSelectedTarget("global")}
                    >
                      <HStack gap={4}>
                        <Box
                          p={2.5}
                          bg={
                            selectedTarget === "global"
                              ? "whiteAlpha.300"
                              : "blue.500"
                          }
                          color="white"
                          borderRadius="xl"
                        >
                          <LuDatabase size={18} />
                        </Box>
                        <VStack align="start" gap={0}>
                          <Text fontWeight="bold" fontSize="sm">
                            Global Foundation
                          </Text>
                          <Text
                            fontSize="xs"
                            color={
                              selectedTarget === "global"
                                ? "blue.100"
                                : "gray.500"
                            }
                          >
                            Core design tokens (standard)
                          </Text>
                        </VStack>
                      </HStack>
                    </Box>
                  </VStack>

                  {/* Projects */}
                  <VStack align="stretch" gap={4}>
                    <Text
                      fontSize="10px"
                      fontWeight="black"
                      color="gray.400"
                      textTransform="uppercase"
                      letterSpacing="widest"
                    >
                      Project Contexts
                    </Text>
                    {projectsByClient.map((clientGroup) => (
                        <VStack key={clientGroup.client} align="stretch" gap={3}>
                          <Text
                            fontSize="xs"
                            fontWeight="black"
                            color="gray.800"
                            px={1}
                          >
                            {clientGroup.client}
                          </Text>
                          {clientGroup.brands.map((brandGroup: ExportBrandGroup) => (
                            <VStack key={`${clientGroup.client}-${brandGroup.id}`} align="stretch" gap={2}>
                              <HStack justify="space-between" px={1}>
                                <Text
                                  fontSize="10px"
                                  fontWeight="black"
                                  color="gray.500"
                                  textTransform="uppercase"
                                  letterSpacing="wider"
                                >
                                  {brandGroup.id}
                                </Text>
                                <Badge
                                  colorPalette="gray"
                                  variant="outline"
                                  fontSize="9px"
                                >
                                  {brandGroup.projects.length}
                                </Badge>
                              </HStack>
                              {brandGroup.projects.map((proj) => {
                                const isSelected = selectedTarget === proj.key;
                                return (
                                  <Box
                                    key={proj.key}
                                    p={4}
                                    borderRadius="2xl"
                                    border="1px solid"
                                    transition="all 0.2s"
                                    borderColor={isSelected ? "blue.400" : "white"}
                                    bg={isSelected ? "blue.500" : "white"}
                                    color={isSelected ? "white" : "inherit"}
                                    boxShadow={isSelected ? "lg" : "sm"}
                                    cursor="pointer"
                                    _hover={{
                                      transform: "translateY(-1px)",
                                      boxShadow: "md",
                                    }}
                                    onClick={() => setSelectedTarget(proj.key)}
                                  >
                                    <HStack gap={4}>
                                      <Box
                                        p={2.5}
                                        bg={
                                          isSelected ? "whiteAlpha.300" : "gray.100"
                                        }
                                        color={isSelected ? "white" : "gray.600"}
                                        borderRadius="xl"
                                      >
                                        <LuLayoutDashboard size={18} />
                                      </Box>
                                      <VStack align="start" gap={0}>
                                        <Text fontWeight="bold" fontSize="sm">
                                          {proj.project}
                                        </Text>
                                        <Text
                                          fontSize="xs"
                                          color={isSelected ? "blue.100" : "gray.500"}
                                        >
                                          Inherits: {proj.client} &gt; {proj.brand} &gt; Global
                                        </Text>
                                        <Text
                                          fontSize="10px"
                                          color={isSelected ? "blue.100" : "gray.400"}
                                          fontFamily="'Space Mono', monospace"
                                        >
                                          {proj.sourceRoot}
                                        </Text>
                                      </VStack>
                                    </HStack>
                                  </Box>
                                );
                              })}
                            </VStack>
                          ))}
                        </VStack>
                      ))}
                  </VStack>
                </VStack>
              </Box>

              {/* RIGHT: PREVIEW */}
              <Box
                flex={1}
                bg="gray.900"
                display="flex"
                flexDirection="column"
                minW={0}
              >
                {tokensLoading && !initialTokens ? (
                  <Flex flex={1} align="center" justify="center">
                    <Text fontSize="sm" color="whiteAlpha.700">
                      Loading token sets…
                    </Text>
                  </Flex>
                ) : (
                  <>
                    <Box
                      p={4}
                      borderBottom="1px solid"
                      borderColor="whiteAlpha.100"
                    >
                      <VStack align="stretch" gap={3}>
                        <HStack justify="space-between" align="start">
                          <VStack align="start" gap={2}>
                            <HStack gap={2}>
                              <Badge
                                variant="surface"
                                borderRadius="md"
                                px={2}
                                py={0.5}
                                bg="blue.500/20"
                                color="blue.300"
                              >
                                {studioPanelTitle}
                              </Badge>
                              <Badge
                                variant="surface"
                                borderRadius="md"
                                px={2}
                                py={0.5}
                                bg="orange.500/20"
                                color="orange.300"
                              >
                                Raw References Preserved
                              </Badge>
                              <Badge
                                variant="surface"
                                borderRadius="md"
                                px={2}
                                py={0.5}
                                bg="whiteAlpha.200"
                                color="whiteAlpha.900"
                              >
                                {studioProfileLabel} Profile
                              </Badge>
                            </HStack>
                            <Text fontSize="12px" color="whiteAlpha.700">
                              {studioPanelDescription}
                            </Text>
                          </VStack>
                          <HStack gap={2}>
                            <HStack
                              gap={1}
                              p={1}
                              borderRadius="xl"
                              bg="whiteAlpha.100"
                            >
                              {(["simple", "detailed"] as const).map((profile) => {
                                const isActive = studioProfile === profile;
                                return (
                                  <Button
                                    key={profile}
                                    size="xs"
                                    variant={isActive ? "solid" : "ghost"}
                                    colorPalette={isActive ? "blue" : "gray"}
                                    onClick={() => setStudioProfile(profile)}
                                  >
                                    {profile === "simple" ? "Simple" : "Detailed"}
                                  </Button>
                                );
                              })}
                            </HStack>
                            <Button
                              size="xs"
                              variant="outline"
                              onClick={handleCopy}
                              disabled={!activeTokenSet}
                              colorPalette={copied ? "green" : "gray"}
                              borderColor="whiteAlpha.300"
                              color="white"
                              _hover={{ bg: "whiteAlpha.100" }}
                              gap={2}
                            >
                              {copied ? <LuCheck /> : <LuCopy />}
                              {copied ? "Copied!" : "Copy Current Set"}
                            </Button>
                            <Button
                              size="xs"
                              variant="outline"
                              onClick={handleDownloadCurrent}
                              disabled={!activeTokenSet}
                              borderColor="whiteAlpha.300"
                              color="white"
                              _hover={{ bg: "whiteAlpha.100" }}
                              gap={2}
                            >
                              <LuDownload />
                              Download Current
                            </Button>
                          </HStack>
                        </HStack>
                        <Text fontSize="12px" color="whiteAlpha.700">
                          The primary download creates one importable JSON file
                          containing all sets for the selected profile. After
                          import, designers may still need to mark sets as
                          source or enabled inside Tokens Studio.
                        </Text>
                      </VStack>
                    </Box>
                    <Flex flex={1} minH={0}>
                      <Box
                        w="320px"
                        minW="320px"
                        borderRight="1px solid"
                        borderColor="whiteAlpha.100"
                        overflowY="auto"
                        p={4}
                        bg="whiteAlpha.50"
                      >
                        <VStack align="stretch" gap={3}>
                          <HStack justify="space-between">
                            <Text
                              fontSize="10px"
                              fontWeight="700"
                              color="whiteAlpha.700"
                              textTransform="uppercase"
                              letterSpacing="wider"
                            >
                              Ordered Token Sets
                            </Text>
                            <Badge colorPalette="blue" variant="subtle">
                              {tokenStudioSets.length}
                            </Badge>
                          </HStack>
                          {tokenStudioSets.map((set: TokensStudioSet) => {
                            const isActive = activeTokenSet?.name === set.name;
                            return (
                              <Box
                                key={set.name}
                                p={3}
                                borderRadius="xl"
                                border="1px solid"
                                borderColor={
                                  isActive ? "blue.400" : "whiteAlpha.200"
                                }
                                bg={
                                  isActive
                                    ? "blue.500"
                                    : "rgba(255,255,255,0.04)"
                                }
                                color={isActive ? "white" : "whiteAlpha.900"}
                                cursor="pointer"
                                onClick={() => setSelectedSetName(set.name)}
                              >
                                <VStack align="stretch" gap={2}>
                                  <HStack justify="space-between">
                                    <Text
                                      fontSize="11px"
                                      fontWeight="700"
                                      color={
                                        isActive ? "white" : "whiteAlpha.700"
                                      }
                                    >
                                      {set.order}. {set.name}
                                    </Text>
                                    <Badge
                                      colorPalette={
                                        set.status === "source"
                                          ? "orange"
                                          : "green"
                                      }
                                      variant="solid"
                                    >
                                      {set.status === "source"
                                        ? "Source"
                                        : "Enabled"}
                                    </Badge>
                                  </HStack>
                                  <Text
                                    fontSize="10px"
                                    color={
                                      isActive ? "blue.100" : "whiteAlpha.600"
                                    }
                                    fontFamily="'Space Mono', monospace"
                                  >
                                    {set.sourceFile ??
                                      `${set.sourceFiles.length} source files`}
                                  </Text>
                                  {set.description && (
                                    <Text
                                      fontSize="10px"
                                      color={
                                        isActive
                                          ? "blue.100"
                                          : "whiteAlpha.700"
                                      }
                                    >
                                      {set.description}
                                    </Text>
                                  )}
                                </VStack>
                              </Box>
                            );
                          })}
                        </VStack>
                      </Box>
                      <Box
                        flex={1}
                        overflow="auto"
                        p={0}
                        css={{
                          "&::-webkit-scrollbar": { width: "8px", height: "8px" },
                          "&::-webkit-scrollbar-track": {
                            background: "rgba(255,255,255,0.05)",
                          },
                          "&::-webkit-scrollbar-thumb": {
                            background: "rgba(255,255,255,0.2)",
                            borderRadius: "10px",
                          },
                          "&::-webkit-scrollbar-thumb:hover": {
                            background: "rgba(255,255,255,0.3)",
                          },
                        }}
                      >
                        <Box
                          px={6}
                          py={4}
                          borderBottom="1px solid"
                          borderColor="whiteAlpha.100"
                        >
                          <HStack justify="space-between">
                            <VStack align="start" gap={0}>
                              <Text
                                fontSize="10px"
                                fontWeight="700"
                                color="whiteAlpha.700"
                                textTransform="uppercase"
                                letterSpacing="wider"
                              >
                                JSON Preview
                              </Text>
                              <Text fontSize="sm" color="white" fontWeight="700">
                                {activeTokenSet?.name || "No token set selected"}
                              </Text>
                              {activeTokenSet?.description && (
                                <Text fontSize="12px" color="whiteAlpha.700">
                                  {activeTokenSet.description}
                                </Text>
                              )}
                            </VStack>
                            {activeTokenSet && (
                              <Badge
                                colorPalette={
                                  activeTokenSet.status === "source"
                                    ? "orange"
                                    : "green"
                                }
                                variant="subtle"
                              >
                                {activeTokenSet.status === "source"
                                  ? "Reference-only in Tokens Studio"
                                  : "Enable in Tokens Studio"}
                              </Badge>
                            )}
                          </HStack>
                        </Box>
                        <SyntaxHighlighter
                          language="json"
                          style={dracula}
                          customStyle={{
                            margin: 0,
                            padding: "24px",
                            fontSize: "13px",
                            lineHeight: "1.6",
                            background: "transparent",
                            minHeight: "100%",
                            whiteSpace: "pre-wrap",
                            wordBreak: "break-all",
                          }}
                          wrapLines={true}
                          wrapLongLines={true}
                        >
                          {activeTokenSet?.json || "{}"}
                        </SyntaxHighlighter>
                      </Box>
                    </Flex>
                  </>
                )}
              </Box>
            </Flex>
          )}

          {/* FOOTER (Studio tab only) */}
          {activeTab === "studio" && (
            <Box p={6} bg="white" borderTop="1px solid" borderColor="gray.100">
              <HStack justify="flex-end" gap={4}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  fontWeight="bold"
                >
                  Cancel
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={tokensLoading || tokenStudioSets.length === 0}
                  onClick={handleDownloadSetPackage}
                  gap={2}
                  borderRadius="xl"
                >
                  <LuDownload size={16} /> Download Set Package
                </Button>
                <Button
                  colorPalette="blue"
                  size="md"
                  disabled={tokensLoading || tokenStudioSets.length === 0}
                  onClick={handleDownloadStudioFile}
                  gap={2}
                  px={8}
                  borderRadius="xl"
                  fontWeight="black"
                >
                  <LuDownload size={18} /> {primaryDownloadLabel}
                </Button>
              </HStack>
            </Box>
          )}
        </Box>
      </Box>
    </Portal>
  );
};
