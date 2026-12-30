import { ConsoleLogger } from "@nestjs/common";

interface StandardLoggerConfig {
  additionalContextsToIgnore?: string[];
}

/**
 * A custom logger that disables all logs emitted by calling `log` method.
 * By default ignores the following contexts:
 * - `InstanceLoader`
 * - `RoutesResolver`
 * - `RouterExplorer`
 * - `NestFactory`
 *
 * To ignore additional contexts, pass them as an array to the constructor.
 */
export class StandardLogger extends ConsoleLogger {
  static contextsToIgnore = [
    "InstanceLoader",
    "RoutesResolver",
    "RouterExplorer",
    "NestFactory",
  ];

  constructor(config?: StandardLoggerConfig) {
    if (config?.additionalContextsToIgnore?.length) {
      StandardLogger.contextsToIgnore.push(
        ...config.additionalContextsToIgnore
      );
    }
    super();
  }

  log(message: any, ...optionalParams: any[]): void {
    const context = optionalParams[optionalParams.length - 1];
    if (
      typeof context === "string" &&
      !StandardLogger.contextsToIgnore.includes(context)
    ) {
      super.log(message, ...optionalParams);
    }
  }
}
