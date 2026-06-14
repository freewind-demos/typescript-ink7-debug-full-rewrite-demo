#!/usr/bin/env node
import { Box, Static, Text, render, useApp, useInput } from "ink";
import { type FC, useEffect, useState } from "react";

// Ink 路径 H：debug:true → 每帧 stdout.write(fullStaticOutput + output) 全量重画

const STATIC_MARKER = "▓▓▓ STATIC ▓▓▓ debug 模式每帧全量写 stdout";

const App: FC = () => {
  const { exit } = useApp();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((value) => value + 1);
    }, 200);

    return () => clearInterval(timer);
  }, []);

  useInput((input) => {
    if (input === "q") {
      exit();
    }
  });

  return (
    <Box flexDirection="column">
      <Static items={[STATIC_MARKER]}>
        {(item) => (
          <Text bold color="green">
            {item}
          </Text>
        )}
      </Static>

      <Box flexDirection="column" marginTop={1}>
        <Text bold>Ink H · debug:true 每帧全量重绘</Text>
        <Text dimColor>tick={tick} 每 200ms 更新 | Static+dynamic 每帧整包 write | q 退出</Text>
        <Text>dynamic counter: {tick}</Text>
      </Box>
    </Box>
  );
};

render(<App />, { debug: true });
