/**
 * Icon names, as a plain type.
 *
 * Lives here rather than in `src/components/common/Icon.tsx` so that
 * `content.ts` has no dependency on a `.tsx` file: the server imports the
 * site content to ground the chat assistant, and a component import would
 * drag JSX and the DOM lib into the server's TypeScript project.
 *
 * `Icon.tsx` maps every name in this union to a glyph; a missing or extra
 * key there is a type error.
 */
export type IconName =
  | 'automation'
  | 'cloud'
  | 'code_blocks'
  | 'corporate_fare'
  | 'deployed_code'
  | 'directions_car'
  | 'factory'
  | 'groups'
  | 'hub'
  | 'medical_services'
  | 'neurology'
  | 'phone_iphone'
  | 'print'
  | 'shopping_bag'
  | 'support_agent'
  | 'web'
