/**
 * Copyright 2025 Beijing Volcano Engine Technology Co., Ltd. All Rights Reserved.
 * SPDX-license-identifier: BSD-3-Clause
 */

import { AigcAPIs, BasicAPIs } from './api';
import { generateAPIs } from './base';

const VoiceChat = generateAPIs(AigcAPIs);
const Basic = generateAPIs(BasicAPIs);
export const checkSessionStatus = async (sessionId: string) => {
  const myHeaders = new Headers();
  myHeaders.append('Content-Type', 'application/json');

  const requestOptions: any = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow',
  };

  return fetch(
    `http://localhost:8080/api/v1/rtc-interview-chat/query-session/${sessionId}/status`,
    requestOptions
  )
    .then((response) => response.json())
    .then((result) => result);
};

export const createSession = async () => {
  const myHeaders = new Headers();
  myHeaders.append('Content-Type', 'application/json');

  const raw = JSON.stringify({
    resume_id: '176',
    job_id: '76',
    user_id: '3',
    job_model_id: '9f23d52f-ae90-11f0-960d-00163e404c3c',
    voice_id: 'S_iNSAiwRH1',
  });

  const requestOptions: any = {
    method: 'POST',
    headers: myHeaders,
    body: raw,
    redirect: 'follow',
  };

  return fetch('http://localhost:8080/api/v1/rtc-interview-chat/create-session', requestOptions)
    .then((response) => response.json())
    .then((result) => result);
};

export const startAgent = async (sessionId: string) => {
  const myHeaders = new Headers();
  myHeaders.append('Content-Type', 'application/json');

  const raw = JSON.stringify({
    interview_session_id: sessionId,
  });

  const requestOptions: any = {
    method: 'POST',
    headers: myHeaders,
    body: raw,
    redirect: 'follow',
  };

  return fetch('http://localhost:8080/api/v1/rtc-interview-chat/start-voice-chat', requestOptions)
    .then((response) => response.json())
    .then((result) => result);
};

export const stopAgent = async (sessionId: string) => {
  const myHeaders = new Headers();
  myHeaders.append('Content-Type', 'application/json');

  const raw = JSON.stringify({
    interview_session_id: sessionId,
  });

  const requestOptions: any = {
    method: 'POST',
    headers: myHeaders,
    body: raw,
    redirect: 'follow',
  };

  return fetch('http://localhost:8080/api/v1/rtc-interview-chat/stop-voice-chat', requestOptions)
    .then((response) => response.json())
    .then((result) => result);
};

export default {
  VoiceChat,
  Basic,
};
