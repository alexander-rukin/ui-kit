/**
 * @rukin/ui - the component library of this UI kit.
 * All values flow from @rukin/tokens; no hardcoded design values.
 */

// Theme
export { ThemeProvider, useTheme, ThemeCtx } from "./theme";
export type { Theme } from "./theme";

// Animation primitives
export { keyframes, ANIM } from "./styles";

// Icon system
export { Icon } from "./Icon";
export type { IconName, IconProps } from "./Icon";

// Voice / decorative
export { Orb } from "./Orb";
export type { OrbProps, OrbState, OrbSpeaker } from "./Orb";

// Components
export { Button } from "./Button";
export type { ButtonProps, ButtonVariant, IconTone } from "./Button";

export { Card } from "./Card";
export type { CardProps, GlassTier } from "./Card";

export { Sheet } from "./Sheet";
export type { SheetProps } from "./Sheet";

export { DetailSheet } from "./DetailSheet";
export { usePullToClose } from "./usePullToClose";
export { useLongPressReorder } from "./useLongPressReorder";
export { useSwipeTabs } from "./useSwipeTabs";
export type { SwipeTabs, SwipeTabsOptions } from "./useSwipeTabs";
export type { LongPressReorder, LongPressReorderOptions } from "./useLongPressReorder";
export type { DetailSheetProps } from "./DetailSheet";

export { CardGrid } from "./CardGrid";
export type { CardGridProps } from "./CardGrid";

export { Input } from "./Input";
export type { InputProps } from "./Input";

export { Textarea } from "./Textarea";
export type { TextareaProps } from "./Textarea";

export { SearchInput } from "./SearchInput";
export type { SearchInputProps } from "./SearchInput";

export { Combobox } from "./Combobox";
export type { ComboboxProps, ComboboxOption } from "./Combobox";

export { DatePicker } from "./DatePicker";
export type { DatePickerProps } from "./DatePicker";

export { FormField } from "./FormField";
export type { FormFieldProps } from "./FormField";

export { Checkbox } from "./Checkbox";
export type { CheckboxProps } from "./Checkbox";

export { Pill } from "./Pill";
export type { PillProps } from "./Pill";

export { Tag } from "./Tag";
export type { TagProps } from "./Tag";

export { Tile } from "./Tile";
export type { TileProps, TileState } from "./Tile";

export { FavStar } from "./FavStar";
export type { FavStarProps } from "./FavStar";

export { AppHeader } from "./AppHeader";
export type { AppHeaderProps } from "./AppHeader";

export { ThemeToggle } from "./ThemeToggle";
export type { ThemeToggleProps } from "./ThemeToggle";

export { Chip } from "./Chip";
export type { ChipProps } from "./Chip";

export { Radio, RadioGroup } from "./Radio";
export type { RadioProps, RadioGroupProps, RadioOption } from "./Radio";

export { Switch } from "./Switch";
export type { SwitchProps } from "./Switch";

export { Select } from "./Select";
export type { SelectProps, SelectOption } from "./Select";

export { Tabs } from "./Tabs";
export type { TabsProps, TabItem } from "./Tabs";

// Feedback & overlays
export { Alert } from "./Alert";
export type { AlertProps } from "./Alert";

export { Toast, ToastProvider, useToast } from "./Toast";
export type { ToastProps, ToastOptions, ToastTone } from "./Toast";

export { Tooltip } from "./Tooltip";
export type { TooltipProps, TooltipPlacement } from "./Tooltip";

export { Notification } from "./Notification";
export type { NotificationProps } from "./Notification";

export { EmptyState } from "./EmptyState";
export type { EmptyStateProps } from "./EmptyState";

export { Modal, ConfirmDialog } from "./Modal";
export type { ModalProps, ConfirmDialogProps } from "./Modal";

export { toneColors, ToneIcon } from "./feedback";
export type { FeedbackTone, ToneColors } from "./feedback";

// Data display
export { Table } from "./Table";
export type { TableProps, TableColumn, TableSort, TableAlign } from "./Table";

export { Pagination } from "./Pagination";
export type { PaginationProps } from "./Pagination";

export { Carousel } from "./Carousel";
export type { CarouselProps, CarouselImage } from "./Carousel";

export { Accordion } from "./Accordion";
export type { AccordionProps, AccordionItem } from "./Accordion";

export { Slider } from "./Slider";
export type { SliderProps } from "./Slider";

export { Badge } from "./Badge";
export type { BadgeProps, BadgeTone, BadgePlacement } from "./Badge";

export { Skeleton } from "./Skeleton";
export type { SkeletonProps, SkeletonVariant } from "./Skeleton";

export { Progress, Spinner } from "./Progress";
export type { ProgressProps, SpinnerProps } from "./Progress";

export { PrioTag } from "./PrioTag";
export type { Priority } from "./PrioTag";

export { Author } from "./Author";
export type { AuthorKind } from "./Author";

// Navigation
export { Breadcrumbs } from "./Breadcrumbs";
export type { BreadcrumbsProps, Crumb } from "./Breadcrumbs";

export { Menu } from "./Menu";
export type { MenuProps, MenuItem } from "./Menu";

export { Stepper } from "./Stepper";
export type { StepperProps, Step } from "./Stepper";

// Overlays
export { Popover } from "./Popover";
export type { PopoverProps, PopoverPlacement } from "./Popover";

export { Drawer } from "./Drawer";
export type { DrawerProps, DrawerSide } from "./Drawer";

// Layout & bits
export { Divider } from "./Divider";
export type { DividerProps } from "./Divider";

export { ButtonGroup } from "./ButtonGroup";
export type { ButtonGroupProps, SegmentItem } from "./ButtonGroup";

export { Link } from "./Link";
export type { LinkProps } from "./Link";

export { Banner } from "./Banner";
export type { BannerProps } from "./Banner";

export { Grid, Stack } from "./Grid";
export type { GridProps, StackProps } from "./Grid";

// Re-export token scales so consumers get one import surface.
export { FS, FW, R, SP, FONT, MOTION, STATUS } from "@rukin/tokens";
