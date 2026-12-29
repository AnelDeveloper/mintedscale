/**
 * What the overlays point at while the two demo videos play. Every cue is keyed
 * to `video.currentTime`, so re-cutting a video means re-timing its list here.
 * Times are seconds; boxes are [x0, y0, x1, y1] in percent of the video frame.
 */
export type Box = readonly [number, number, number, number];
/** from, to, tag, box and, when the box moves, the box it ends on. */
export type Focus = readonly [number, number, string, Box, Box?];

export type Cues = {
  duration: number;
  focus: readonly Focus[];
  /** from, to, x, y: a finger tap in the app recording. */
  taps?: readonly (readonly [number, number, number, number])[];
  /** Every cut, for the "cut" tag. */
  cuts?: readonly number[];
  /** Cuts long enough to draw as clips on the timeline. */
  clips?: readonly number[];
  /** Titles burned into the video, typed out as they appear. */
  titles?: readonly (readonly [number, number, string])[];
  animations?: readonly (readonly [number, number])[];
};

export const teaserCues: Cues = {
  duration: 28.5,
  cuts: [
    2.57, 3.1, 5.4, 6.27, 6.4, 6.5, 6.63, 6.77, 6.9, 7.9, 8.1, 8.27, 8.47, 8.6, 8.77, 8.9, 9.13, 9.27, 10.9,
    12.7, 13.97, 15.27, 17.43, 19.73, 25.1,
  ],
  clips: [
    2.57, 3.1, 5.4, 6.27, 6.77, 7.9, 8.27, 8.6, 8.9, 9.27, 10.9, 12.7, 13.97, 15.27, 17.43, 19.73, 25.1,
  ],
  titles: [
    [6.1, 7.4, "Godine treninga"],
    [8.6, 10.2, "Greške"],
    [10.7, 11.95, "Borbe"],
    [12.7, 13.95, "Lekcije"],
    [17.6, 19.7, "Sve na jednom mestu."],
    [19.8, 20.85, "Joker aplikacija"],
    [21, 22.25, "Moji treninzi"],
    [22.4, 24.15, "Moja akademija"],
    [24.4, 25, "Moji programi"],
    [25.9, 28.4, "Moje iskustvo"],
  ],
  animations: [
    [2.57, 3.1],
    [5.3, 5.6],
    [19.75, 28.4],
  ],
  focus: [
    [0, 2.57, "detail", [45, 25, 77, 68]],
    [2.57, 3.1, "motion", [5, 4, 95, 96]],
    [3.1, 5.3, "detail", [22, 20, 60, 92], [10, 8, 86, 96]],
    [5.3, 5.6, "motion", [5, 4, 95, 96]],
    [5.6, 6.1, "detail", [42, 25, 80, 49]],
    [6.1, 7.4, "text", [10, 77, 90, 89]],
    [8.1, 8.27, "detail", [6, 26, 76, 60]],
    [8.47, 8.6, "detail", [6, 26, 76, 60]],
    [8.6, 10.2, "text", [24, 77, 76, 89]],
    [10.7, 11.95, "text", [27, 77, 73, 89]],
    [12.7, 13.95, "text", [22, 77, 78, 89]],
    [14, 15.27, "detail", [6, 34, 94, 86]],
    [15.27, 16.4, "detail", [20, 12, 66, 90], [40, 28, 92, 95]],
    [16.4, 17.43, "detail", [40, 28, 92, 95], [58, 30, 97, 97]],
    [17.43, 18.3, "detail", [12, 9, 88, 64]],
    [18.3, 19.7, "text", [3, 79, 97, 89]],
    [19.75, 20.95, "motion", [26, 32, 74, 71]],
    [21, 22.3, "motion", [5, 24, 95, 96]],
    [22.4, 24.3, "motion", [8, 28, 92, 88]],
    [24.4, 25, "text", [8, 9, 92, 19]],
    [25.1, 28.4, "motion", [5, 22, 95, 96]],
  ],
};

export const appCues: Cues = {
  duration: 12,
  focus: [
    [0, 0.45, "login", [2.5, 24.5, 97.5, 59.5]],
    [0.45, 0.97, "login", [2.5, 50.6, 97.5, 59.1]],
    [0.97, 1.75, "academy", [2.5, 29.5, 97.5, 52]],
    [1.75, 4.5, "academy", [2.5, 9, 97.5, 91]],
    [4.5, 5.13, "academy", [2.5, 29.5, 97.5, 52]],
    [5.13, 5.85, "program", [2.5, 25.5, 97.5, 34.5]],
    [5.85, 6.9, "program", [2.5, 6, 97.5, 91]],
    [6.9, 7.85, "program", [2.5, 31, 97.5, 73]],
    [7.85, 8.43, "shop", [40, 93.2, 60, 99.6]],
    [8.43, 9.2, "shop", [2.5, 17, 97.5, 78]],
    [9.2, 11, "shop", [2.5, 6, 97.5, 91]],
    [11, 12, "shop", [2.5, 15, 97.5, 76]],
  ],
  taps: [
    [0.6, 0.95, 50, 54.9],
    [4.6, 5.1, 52, 46],
    [7.85, 8.35, 50, 96.6],
  ],
};

/** The app's login screen as a sketch: x, y, width, height, radius, fill, stroke. */
export const wireframe: readonly (readonly [number, number, number, number, number, string, string?])[] = [
  [16, 125, 133, 33, 4, "#f4f2f7"],
  [16, 201, 42, 7, 3, "#6b6975"],
  [16, 218, 358, 46, 4, "#141318", "#2c2b35"],
  [16, 284, 54, 7, 3, "#6b6975"],
  [16, 301, 358, 47, 4, "#141318", "#2c2b35"],
  [16, 370, 18, 18, 3, "#3ddc84"],
  [44, 375, 66, 8, 4, "#e9e7ee"],
  [16, 413, 358, 52, 3, "#3ddc84"],
  [137, 492, 116, 8, 4, "#e9e7ee"],
  [110, 543, 77, 43, 3, "#0c1a13", "#3ddc84"],
  [193, 543, 87, 43, 3, "#111015", "#2c2b35"],
  [72, 612, 116, 8, 4, "#55535c"],
  [212, 612, 106, 8, 4, "#55535c"],
  [100, 765, 190, 9, 4, "#55535c"],
];
