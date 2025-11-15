"use client";

import { Button } from "@/components/base/buttons/button";
import { Badge, BadgeWithDot, BadgeWithIcon } from "@/components/base/badges/badges";
import { Tabs } from "@/components/application/tabs/tabs";
import { Avatar } from "@/components/base/avatar/avatar";
import { Input } from "@/components/base/input/input";
import { Select } from "@/components/base/select/select";
import { SelectItem } from "@/components/base/select/select-item";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { RadioGroup, RadioButton } from "@/components/base/radio-buttons/radio-buttons";
import { Toggle } from "@/components/base/toggle/toggle";
import { Tooltip, TooltipTrigger } from "@/components/base/tooltip/tooltip";
import { 
  User01, 
  SearchSm, 
  Settings01, 
  Plus, 
  CheckCircle,
  AlertCircle,
  Bell01
} from "@untitledui/icons";

const selectItems = [
  { id: "1", label: "Option 1", supportingText: "Description 1" },
  { id: "2", label: "Option 2", supportingText: "Description 2" },
  { id: "3", label: "Option 3", supportingText: "Description 3", isDisabled: true },
  { id: "4", label: "Option 4", supportingText: "Description 4" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-black dark:text-zinc-50 mb-2">
            Untitled UI Components Showcase
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            A collection of awesome Untitled UI components
          </p>
        </div>

        {/* Buttons Section */}
        <section className="mb-16 rounded-xl bg-white p-8 dark:bg-zinc-900 shadow-sm">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-6">Buttons</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">Sizes</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="sm">Small Button</Button>
                <Button size="md">Medium Button</Button>
                <Button size="lg">Large Button</Button>
                <Button size="xl">Extra Large Button</Button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">Variants</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button color="primary">Primary</Button>
                <Button color="secondary">Secondary</Button>
                <Button color="tertiary">Tertiary</Button>
                <Button color="link-gray">Link Gray</Button>
                <Button color="link-color">Link Color</Button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">With Icons</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button iconLeading={Plus}>Add Item</Button>
                <Button iconTrailing={Settings01}>Settings</Button>
                <Button iconLeading={SearchSm} />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">States</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button isLoading>Loading</Button>
                <Button isDisabled>Disabled</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Badges Section */}
        <section className="mb-16 rounded-xl bg-white p-8 dark:bg-zinc-900 shadow-sm">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-6">Badges</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">Types</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Badge type="pill-color" color="gray">Pill Color</Badge>
                <Badge type="color" color="brand">Badge Color</Badge>
                <Badge type="modern">Badge Modern</Badge>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">Colors</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Badge color="gray">Gray</Badge>
                <Badge color="brand">Brand</Badge>
                <Badge color="success">Success</Badge>
                <Badge color="warning">Warning</Badge>
                <Badge color="error">Error</Badge>
                <Badge color="blue">Blue</Badge>
                <Badge color="purple">Purple</Badge>
                <Badge color="pink">Pink</Badge>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">With Dot</h3>
              <div className="flex flex-wrap items-center gap-4">
                <BadgeWithDot color="success">Online</BadgeWithDot>
                <BadgeWithDot color="error">Offline</BadgeWithDot>
                <BadgeWithDot color="warning">Pending</BadgeWithDot>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">With Icon</h3>
              <div className="flex flex-wrap items-center gap-4">
                <BadgeWithIcon iconLeading={CheckCircle} color="success">Verified</BadgeWithIcon>
                <BadgeWithIcon iconLeading={AlertCircle} color="error">Error</BadgeWithIcon>
                <BadgeWithIcon iconLeading={Bell01} color="warning">Notification</BadgeWithIcon>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="mb-16 rounded-xl bg-white p-8 dark:bg-zinc-900 shadow-sm">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-6">Tabs</h2>
          
          <div className="space-y-6">
            <Tabs defaultSelectedKey="tab1">
              <Tabs.List type="button-brand" size="md" items={[]}>
                <Tabs.Item id="tab1" label="Home">
                  Home
                </Tabs.Item>
                <Tabs.Item id="tab2" label="Messages" badge={3}>
                  Messages
                </Tabs.Item>
                <Tabs.Item id="tab3" label="Settings">
                  Settings
                </Tabs.Item>
              </Tabs.List>
              <Tabs.Panel id="tab1" className="mt-4">
                <p className="text-zinc-600 dark:text-zinc-400">This is the Home tab content</p>
              </Tabs.Panel>
              <Tabs.Panel id="tab2" className="mt-4">
                <p className="text-zinc-600 dark:text-zinc-400">This is the Messages tab content</p>
              </Tabs.Panel>
              <Tabs.Panel id="tab3" className="mt-4">
                <p className="text-zinc-600 dark:text-zinc-400">This is the Settings tab content</p>
              </Tabs.Panel>
            </Tabs>

            <Tabs defaultSelectedKey="tab4">
              <Tabs.List type="underline" size="md" items={[]}>
                <Tabs.Item id="tab4" label="Overview">
                  Overview
                </Tabs.Item>
                <Tabs.Item id="tab5" label="Analytics">
                  Analytics
                </Tabs.Item>
                <Tabs.Item id="tab6" label="Reports">
                  Reports
                </Tabs.Item>
              </Tabs.List>
              <Tabs.Panel id="tab4" className="mt-4">
                <p className="text-zinc-600 dark:text-zinc-400">Underline style tabs</p>
              </Tabs.Panel>
              <Tabs.Panel id="tab5" className="mt-4">
                <p className="text-zinc-600 dark:text-zinc-400">Analytics content here</p>
              </Tabs.Panel>
              <Tabs.Panel id="tab6" className="mt-4">
                <p className="text-zinc-600 dark:text-zinc-400">Reports content here</p>
              </Tabs.Panel>
            </Tabs>
          </div>
        </section>

        {/* Avatar Section */}
        <section className="mb-16 rounded-xl bg-white p-8 dark:bg-zinc-900 shadow-sm">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-6">Avatars</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">Sizes</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Avatar size="xs" initials="JD" />
                <Avatar size="sm" initials="JD" />
                <Avatar size="md" initials="JD" />
                <Avatar size="lg" initials="JD" />
                <Avatar size="xl" initials="JD" />
                <Avatar size="2xl" initials="JD" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">With Status</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Avatar size="md" initials="JD" status="online" />
                <Avatar size="md" initials="JD" status="offline" />
                <Avatar size="md" initials="JD" verified />
                <Avatar size="md" placeholderIcon={User01} status="online" />
              </div>
            </div>
          </div>
        </section>

        {/* Form Elements Section */}
        <section className="mb-16 rounded-xl bg-white p-8 dark:bg-zinc-900 shadow-sm">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-6">Form Elements</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">Input</h3>
              <div className="flex flex-col gap-4 max-w-md">
                <Input
                  label="Email"
                  placeholder="Enter your email"
                  type="email"
                />
                <Input
                  label="Search"
                  placeholder="Search..."
                  icon={SearchSm}
                />
                <Input
                  label="Disabled Input"
                  placeholder="This is disabled"
                  isDisabled
                />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">Select</h3>
              <div className="max-w-md">
                <Select
                  label="Choose an option"
                  placeholder="Select an option"
                  items={selectItems}
                >
                  {(item) => (
                    <SelectItem id={item.id} textValue={item.label}>
                      {item.label}
                    </SelectItem>
                  )}
                </Select>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">Checkbox & Radio</h3>
              <div className="flex flex-col gap-4">
                <Checkbox>Accept terms and conditions</Checkbox>
                <Checkbox defaultSelected>Remember me</Checkbox>
                <Checkbox isDisabled>Disabled checkbox</Checkbox>
              </div>
              <div className="mt-4">
                <RadioGroup>
                  <RadioButton value="option1" label="Option 1" />
                  <RadioButton value="option2" label="Option 2" />
                  <RadioButton value="option3" label="Option 3" />
                </RadioGroup>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">Toggle</h3>
              <div className="flex flex-col gap-4">
                <Toggle>Enable notifications</Toggle>
                <Toggle defaultSelected>Dark mode</Toggle>
                <Toggle isDisabled>Disabled toggle</Toggle>
              </div>
            </div>
          </div>
        </section>

        {/* Tooltip Section */}
        <section className="mb-16 rounded-xl bg-white p-8 dark:bg-zinc-900 shadow-sm">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-6">Tooltips</h2>
          
          <div className="flex flex-wrap items-center gap-4">
            <Tooltip title="This is a tooltip message">
              <TooltipTrigger>
                <Button>Hover me</Button>
              </TooltipTrigger>
            </Tooltip>
            <Tooltip title="Open settings menu">
              <TooltipTrigger>
                <Button iconLeading={Settings01}>Settings</Button>
              </TooltipTrigger>
            </Tooltip>
            <Tooltip title="View your notifications">
              <TooltipTrigger>
                <Button iconLeading={Bell01}>Notifications</Button>
              </TooltipTrigger>
            </Tooltip>
          </div>
        </section>
      </main>
    </div>
  );
}
