/**
 * Copyright 2020 Vercel Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import NProgress from "nprogress";
import { useEffect } from "react";
import { useNavigation } from "react-router-dom";

import "@/styles/nprogress.css";

NProgress.configure({ showSpinner: false });

export default function Progress() {
  const { state } = useNavigation();

  useEffect(() => {
    if (state !== "idle") {
      const timeout = setTimeout(NProgress.start, 100);
      NProgress.set(0.3);
      NProgress.start();

      return () => {
        clearTimeout(timeout);
        NProgress.done(true);
      };
    }
  }, [state]);

  return <></>;
}
