import Box from "@mui/material/Box";
import SvgIcon from "@mui/material/SvgIcon";
import Typography from "@mui/material/Typography";
import {
  BrandButton,
  BrandCard,
  BrandInput,
  BrandModal,
  BrandProgress,
  BrandTextArea,
  type BrandCardSize,
  type BrandCardVariant,
} from "@playground/ui";
import { useState } from "react";

import { Grid, Row, Section } from "./Section";

const buttonVariants = ["contained", "outlined", "text"] as const;
const buttonColors = ["primary", "secondary"] as const;
const buttonSizes = ["small", "medium", "large"] as const;
const cardVariants: BrandCardVariant[] = ["default", "outlined", "elevated", "soft"];
const cardSizes: BrandCardSize[] = ["small", "medium", "large"];

const capitalize = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

function AddIcon() {
  return (
    <SvgIcon fontSize="small">
      <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z" />
    </SvgIcon>
  );
}

function ArrowIcon() {
  return (
    <SvgIcon fontSize="small">
      <path d="m13 5 7 7-7 7-1.4-1.4 4.6-4.6H4v-2h12.2l-4.6-4.6z" />
    </SvgIcon>
  );
}

function Buttons() {
  const [clicks, setClicks] = useState(0);

  return (
    <Section id="buttons" title="BrandButton">
      <BrandCard fullWidth>
        <Box sx={{ display: "grid", gap: 3 }}>
          {buttonColors.map((color) => (
            <Row key={color}>
              {buttonVariants.map((variant) => (
                <BrandButton key={variant} color={color} variant={variant}>
                  {capitalize(color)} {variant}
                </BrandButton>
              ))}
            </Row>
          ))}
          <Row>
            {buttonSizes.map((size) => (
              <BrandButton key={size} size={size}>
                {capitalize(size)}
              </BrandButton>
            ))}
          </Row>
          <Row>
            <BrandButton disabled>Disabled</BrandButton>
            <BrandButton disabled variant="outlined">
              Disabled outlined
            </BrandButton>
            <BrandButton loading>Loading</BrandButton>
            <BrandButton startIcon={<AddIcon />}>Start icon</BrandButton>
            <BrandButton variant="outlined" endIcon={<ArrowIcon />}>
              End icon
            </BrandButton>
          </Row>
          <BrandButton fullWidth color="secondary" onClick={() => setClicks((count) => count + 1)}>
            Full width: clicked {clicks} {clicks === 1 ? "time" : "times"}
          </BrandButton>
        </Box>
      </BrandCard>
    </Section>
  );
}

function Inputs() {
  const [name, setName] = useState("");

  return (
    <Section id="inputs" title="BrandInput">
      <BrandCard fullWidth>
        <Grid min={260}>
          <BrandInput
            label="Default (controlled)"
            placeholder="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            helperText={name ? `Hello, ${name}` : "Type to see the value update"}
            fullWidth
          />
          <BrandInput label="Required" required fullWidth />
          <BrandInput label="Disabled" defaultValue="Read only for now" disabled fullWidth />
          <BrandInput
            label="With error"
            defaultValue="not-an-email"
            errorMessage="Enter a valid email address"
            fullWidth
          />
          <BrandInput label="Email" type="email" helperText="Uncontrolled input" fullWidth />
          <BrandInput label="Password" type="password" autoComplete="new-password" fullWidth />
          <BrandInput label="Number" type="number" fullWidth />
          <BrandInput label="Date" type="date" fullWidth />
        </Grid>
      </BrandCard>
    </Section>
  );
}

function TextAreas() {
  return (
    <Section id="text-areas" title="BrandTextArea">
      <BrandCard fullWidth>
        <Grid min={260}>
          <BrandTextArea
            label="Notes"
            placeholder="Write a few lines"
            helperText="Grows from 3 to 6 rows"
            maxRows={6}
            fullWidth
          />
          <BrandTextArea label="Required message" required fullWidth />
          <BrandTextArea label="Disabled notes" defaultValue="Locked" disabled fullWidth />
          <BrandTextArea label="Feedback" errorMessage="Feedback cannot be empty" fullWidth />
        </Grid>
      </BrandCard>
    </Section>
  );
}

function Cards() {
  return (
    <Section id="cards" title="BrandCard" description="Cards are content-width unless fullWidth.">
      <Grid min={240}>
        {cardVariants.map((variant) => (
          <BrandCard
            key={variant}
            variant={variant}
            title={`${capitalize(variant)} card`}
            subtitle={`variant="${variant}"`}
            fullWidth
          >
            <Typography variant="body2">A title, a subtitle and some content.</Typography>
          </BrandCard>
        ))}
      </Grid>
      <Box sx={{ mt: 2, display: "grid", gap: 2, justifyItems: "start" }}>
        {cardSizes.map((size) => (
          <BrandCard
            key={size}
            size={size}
            title={`${capitalize(size)} card`}
            actions={
              <>
                <BrandButton size="small">Confirm {size}</BrandButton>
                <BrandButton size="small" variant="text">
                  Dismiss {size}
                </BrandButton>
              </>
            }
          >
            <Typography variant="body2">With an action area.</Typography>
          </BrandCard>
        ))}
      </Box>
    </Section>
  );
}

function Modal() {
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const close = () => setOpen(false);

  return (
    <Section id="modal" title="BrandModal">
      <Row>
        <BrandButton onClick={() => setOpen(true)}>Open modal</BrandButton>
        <Typography role="status" variant="body2" sx={{ color: "text.secondary" }}>
          {confirmed ? "Confirmed" : "Not confirmed yet"}
        </Typography>
      </Row>
      <BrandModal
        open={open}
        onClose={close}
        title="Example modal"
        maxWidth="xs"
        actions={
          <>
            <BrandButton variant="text" onClick={close}>
              Cancel
            </BrandButton>
            <BrandButton
              onClick={() => {
                setConfirmed(true);
                close();
              }}
            >
              Confirm
            </BrandButton>
          </>
        }
      >
        <Typography>
          Close it with the button, the Escape key or a click outside. It fills the screen on
          phones.
        </Typography>
      </BrandModal>
    </Section>
  );
}

function Progress() {
  const [value, setValue] = useState(40);

  return (
    <Section id="progress" title="BrandProgress">
      <BrandCard fullWidth>
        <Box sx={{ display: "grid", gap: 3 }}>
          <BrandProgress label="Determinate linear" value={value} showPercentage />
          <Row>
            <BrandButton
              size="small"
              variant="outlined"
              onClick={() => setValue((current) => Math.max(0, current - 10))}
            >
              Decrease
            </BrandButton>
            <BrandButton
              size="small"
              variant="outlined"
              onClick={() => setValue((current) => Math.min(100, current + 10))}
            >
              Increase
            </BrandButton>
          </Row>
          <BrandProgress label="Indeterminate linear" />
          <Row>
            <BrandProgress
              variant="circular"
              label="Determinate circular"
              value={value}
              showPercentage
            />
            <BrandProgress variant="circular" label="Indeterminate circular" />
          </Row>
          <BrandProgress label="Warning" color="warning" value={75} showPercentage />
          <BrandProgress label="Error" color="error" value={20} showPercentage />
        </Box>
      </BrandCard>
    </Section>
  );
}

export function ComponentSections() {
  return (
    <>
      <Buttons />
      <Inputs />
      <TextAreas />
      <Cards />
      <Modal />
      <Progress />
    </>
  );
}
