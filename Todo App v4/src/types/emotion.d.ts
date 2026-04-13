// .d.ts when defining extensions for third-party libraries
import "@emotion/react";
import { AppTheme } from "../styles/theme";

// extend emotion Theme with our AppTheme
declare module "@emotion/react" {
  export interface Theme extends AppTheme {}
}
