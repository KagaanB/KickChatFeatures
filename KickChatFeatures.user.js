// ==UserScript==
// @name         KickChatFeatures
// @namespace    https://kick.com/
// @updateURL    https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js
// @downloadURL  https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js
// @version      1.47.11
// @description  Kick için chat geçmişini depolayıp görmenizi sağlayan bir araç.
// @description:en  A tool that stores Kick chat history and lets you browse it.
// @author       KaganB (Co-developed with Claude)
// @copyright    2026, KaganB (https://github.com/KagaanB)
// @license      GPL-3.0-or-later
// @homepageURL  https://github.com/KagaanB/KickChatFeatures
// @supportURL   https://github.com/KagaanB/KickChatFeatures/issues
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAATcElEQVR42q2aeZAdV3XGf+fe7n7L7KsWa2RJlmxZlvcNMI5XYidFAlTFQAhQCQmmjIFiSVKkEqACSUgoEgihKJMQQhZDKCCJcSB22UGADTa25Q1jWZLlRfs2y5t5M2/pvvfkj+5+y8xIWMSvunruW+b2d7bvnnvOldfzxgb1OvVGdjWaNGOaMXFM7EgSEofzeIdTvKIer6iiQHrvHJzSS5D03n0Zg7HY/ApCwogoJCpQKFAsUSpSKlMu0xOkuJsZ7jghcSQOl4JuYfV4uhF3vn4x9MvOIED+REEMJh17nMc5nCOJiQOCmLhJI6hRi2k22gLESVvrmQwtMV4Wrf88STIZ0vk93uA93uENzpEkWEsSE1saBhM0qOcOk1ngJOgzGQTtAL9YDMmBLPv2BOpPfSkdtNTUMr7BO5zFJDhDYombGIORXIA4h57el0FPx6So74JkwAgKTk8I3QiS/yD9PeC0/S2iqqIZ+lSM3JGMxws+wRlcQpJCNxhB7DCjnegdzrdjwC31H0LR1UXKlppPNYaSBwgA4yGDIXMue9sfoEqiLefIfu9zMUVQFdXOaM6+6boWfZJpyA4ylBAnxA6XkOSBkkJv4VbNHuJ1ZcTdF/LB9cw0eHQW4KI+blnLdUP8qMIHJrjtfLaU+NZRBgM+eyYf2cDbVnHVMIln5wLAub3cPMF1Q+yrM50A8r61fPwsWRXxwDRickkyxItoKgXe0kYQ03Q5aJdHest/UvJpuT6qFA1rCjpQYiRUoGT49CauWcuP9vORPVw5xIYB9lQA3jPBu86AGJTLR3nrBH/0NH/5IlcM8IktEPOTCs/VWF3gYxsY7uObB1HFgmvFVepC+Ay9cx3km9rS5AEQu5xAl0ffCgCvGnvUkyjAm1Zw9QiNKh/chULd4RNiBXhFP055vMKVD/OF51DloxsoGqYTkiZJTNGg8PZVDJXZOalfOwyivoMtsjDQdBVqXSnTJMQxzSAm1oynWh7vfU78XfyjgOiCo+YR0V5LJNy6Bgm5ez8PzeY6yRVkBWvYUeX+GXYv8NZV9EScXqTpCQwIC46hkFsnVJDP76OaYC0u8470oZKTqSDpHVwnRwWOpJNwctdfgr4VpLMJkzETwoDl6iEuHsLHfPLFkxG7FQKh12IKlGzuHTAZ8+HTOW2A7Uf5x4MYUe9bNNoagAfjW1Hfzb9BQtLKDjpJcyl6TWerO441FVhT5LdWIhHfepEHK4RCrDnPaJtGU7qsOj67l7Eix5psLoMwFXP5ALeuZb7G7+/WmhNj8mcsXSK9X7xsty3gcsZNP23nOanQHXMpBjw6l4DnsgFKBjw75nMuVwIBSHIabK0Dc44P7c6mKZvs0w+spSfi2Vl+Ws0YomNRWyKGLjJCitN0+I/X7kV3mawh/RMJKGsKjITg+NVRhCxwSzazUhoDrbtAIJRMG9tgwIYeNOG0AisjFJWuhy5aj2l7eGdAJ2ZZ9G3O6RggqCoGRkNQPBgDnq29bCjhFYH+AJRZB2TWKJrMDommax+uO7koRWzpQXKLdeirRaapg2hGML5TDNMJ3Z/UAtm4P2A8AiUwfOcoMzGFiEv6AXosQwHAZJwL4BkKMww9ltEQSe2jBAF3HOHxWQi4fmRpZtWhPjpNkXNmJkNqAV0mYztRltZv6QvA8LM5bn6Gg3UwbQFSC0zHWc6DMh4xFKDwsQ08+WreMM6RJoDzvH8X904B/MoIg0Fmw+Vl6LxShszsYJZyzlJNdEkSGUIB4a5JDjZ4oALCRX2ZyksGlJoHSBSU8ZA1RQQqMav6uLSf2QSUesyhJt+dhJiJHt68IltDTmCHDklo+XwmwAmC5gQZv8uTykAQuPM4JFzQx4qIWDMEKYyqQ5WBkLEQhafm8TErI5qKeowwGnL/DE/PooZbJ+i3LSMs1eDSKxXDnMhnFiu+FXbVhIrDKX0WhR9M83yVwRJXDDKb0FScUjYAj84iIIbfGKdoGA2zeeqeusMpBSFRvnYYcZzTxxu7jLCs+paKYZaFe7Kt1kzCbIItsLGcvb1nClPiXach4BVb4LQiwBcPsqOCDbnldB69nL/ahFF+OINAKaI3yrB+4yjVJhLx7jUUDK5thGV3f4s8xZ7a7jbNRAYDjtXZNskDFQT2N/AxRxo8WGHAMtlg2ySPVZlN+PYxRgNWhqwrkcBX9vPpFykYBg3bprhnippnKiYQ+gQD981wtIlhCX3IsuN2wv2L724FWipL1+nW5wZJKX9NxHiBasKztTYvLn1FgggNf/ISxqKx/IKgjYgBr+qWbh+lW4Gy3I5YsEjrcxF1L0mHi9Xfufi91DpOurC69mfFtZS3UD6T4nqildg+TAH1+AWSWZJJmkdpHpL4uCYVXBU3RzJNPL1ELoNIRpMvXQw5Jegt3LZMzwUMXcvQtfReRGGg7bfaYYhO02SXw9VJpmnsY2En809T20ltD/W9uLmOp1nU83Nt8lItIDaDbkoMXsnwaxm+jp4t6e6PZI6kgq+hDjxIh1o0V61FAiRAQkwBU8ZGGBDwkDSov8DcQ0x/j8p91Pacghjy891dwGP7WfUOVv8efecgkCjNwySVTCrbgyliIiRIM4gOUvPg0CS7fII20BhNUI8YpIDtIRgkCAAaFSo/ZvIOjt9B83CX+k5ZADFpBYixm1j/pwycjYP6YZIpxGAHCQaxxcUL3Ut/jII28TXcPG4BbSIR4RjRAAZqhzhwG/s/RzJzMhnk5G4TjrLxr1n9doCFfSQzBAOEY9hSu/x3CtGkyzy87W6Kq5JM4+YxJYprCQ2zO9j1PqbvPaEMchL0vRey5V8Y2Eq9Qn0/QR+F0xDbgVvg5SqIdpCLKskU8SSmRGkCTdj5Xg7etrwM9kToB6/mvDspr6O6F1ehuI7CKGrykpK8fOhZEveCLROO4GrUDxEOMv7rNI4x9xBiF5vRLuv3g9dy3n8RDjH/LLZIaR0mRPXEuLWbMuWkpeeTWy8vpABBH6ZAfS+2j/HXUnmY2i6kO9GQpeh7zuHCHxCNUN1FNEI4gnddxKu+Xd0Ts9x66zNp0x+L6aoGdhYukA6ilAycSLaqeI8YkiqN/fRuZuEFtl9CPNUVTnbRqmAizvkm/WdR3U04QjQCYA3GYNNysGSDtDqcFW6aNA9hQiRAPdZmv0GwJoNsBJ+AEk+jio2yRShIp0pnU4xQP8jkPXhHtAIUW0AdzSn6TieuM7Oty5HsosVv5TtY924WjiBQWIUocz9l13s58k0m7yaexfQw+xjNaWovML+b0jq0yc9u4oWP0nsh8zt4+k3UnqNxmHgO28fsw2AIB3jmnVSfpHg6j13JoduY/iHlsymsoPIIC3uYe4pD/4xfQIo8fiWH/p5j/0n/ZZTX4R1hH80D2CHKmzn8Fdz8Ug9MldHP5bu51nHpU1ztuCrhemXrnQClTRQmGH0d6z/Z/qfei7hOueyZ7N/X/wWXPsHo67NvwxVs+TrAlq9yjQKseBuX7gAYvpHSJvou56ompU15KlTivLtYfSsYzr+X8ibGf5PrlatirlGuOMor93G9suKtmbpbGXDm/cDQDfRtpHaEcKQdK7aEWDZ/mVc9z9bbEQvCOf/BRfdxzr8jMP80doDCaSzsYOg8zvkGwQCrb+Gy7xEMgmCKKEhEOIrGYFj/SdZ/grmf0JxEE4au4/InuHw3IzdQ+QE9W1lxHX2vRAIUMCgEw1myNPJrXTEQdJph8BpEcRVKG7PypIKEqMPHBBZ6MsGGb6SnRAME5h6huJZwjOYRvJJUSGYprmNwC/NHQJEQn6BNwlGSafCEI9m+XwRfp7iBkfNogANTov4icwfZ8Ocg+LRcpBiLBCSevosxJXwtIwbTKtsBPWfjBATTIZcpANT2UDuK80gIULmP44/RPA4w9xA9W4lWkkyCoEm24Ut8Nq2J8HWAaAXNIwD1Zzn6daLVhCOoo3GAYz9h6gEsDN9IfJT9f0tpDcXTMj22fCyZo7CGwqq22xtBRARFAsIxfMu9WqwXAOy6mftXMLmNcBjgyRt45CLmdwBUn6T3AoJ+4ikUNAEwYQfDBmgDIBgmmQZ4/FqO38H6T2ADTImp7/LwK9jzhwiseQ+9l7LvUxy8HZNrNhMgwtcICoRjLdbMHyKICTCFtJTdHd4hwPhbOP2PKU7gmwDrPs5ZX6J3K/U54qMMvYbSBppHl2QZ+T1NAWwvyQzAxs9QXM+Rf8Mrfp7Bqzn/Ljb9DQmUxzn/25Q28ux7qB3KipctytQYQYJeSXtrdHQj8E1x02KMaNwtQAAwfhOb/4z+M/ELAKtvYeJ3KQyxsAfg4N9x/A58jeZcZsBUc9nYZQJIiFsA2PB+xm5iZlv2triOlTfQfymaMPUYQS+bv0Iyw7E7CFpTgaiIiORGbrOQqIgV9VSfIFDEi487dm2CWNwscZJnE+Drmanqz4FQeYDGAcTQ2JfFTFrBTSlLImwPGMQggliSBAlB0BgJ27Mls2y/iGP/w/AVSEDzQJcmNcYUcJr6oYiKIKazazl9r6hge3AzmHzPrT5ToQRZLiSWZJL53VSfp/oEJuJVT3P+3WjC/A6kAPlGwpRAqTzAoS+Bp3wm8XQ2lboszEwBV6V+nKn78QuEo7zwUR5/A5owcEWWr4hKqjXbQzIl8WERQEWQIOvkeBGofF/rUxKu0MZeorG0yUMwoEOvIVqdZ2IJ6njiOuIpxt9INMHQDaCE4wy8Gl/NdnC+gYfSBorref7DmBJrP0zvSspnMXxjVgowJdw8EjL53zx0IY39XLCNs77Mnj9g4Sk2fIrRG8T5LHFQFV8jKDPzmDSPZ+0UQSQkzAoaRhPP1tt19Vuo/IzSGSrFPGPLe/NGqD7D5J2ox/bTdwnljZgippS5qY9BOPgFSlsYvR6FynYq36fvFQxdkaU6adPL15nbTs+5HPoHqtsxPRTXs/K3Ka8miTGhBGR9UFREcPM09jOwWfb8Oc/+iYQWnAASEWWFLauJY/QGveAuakfVLVBap2niqQqmXbCy7aSzXYPoZF7b0bpvZaI+z6VVM/Iz3al3usH3HmMERV2qe8FjAhZ2SjRO2CePvpKZRySw4AUVI+Rh4EwgMv09mXmQ0ri4WXwjTYgRIfXCNA2OXXalDc2lu8rEt8tv3mdt0BalZtSddnNpt1zS/zIiKW+KkRS9DaR5RHBSGpLJ78jsdhMaETUiRkRsRETe3xGLS/DHWfFmIaC+l2icVtNN0j2fICa7TrQ1E+lSrCy7DZKOtULyZam1Y1BBEYO10jxMfFh6z5ZkTp55m8RHxFgjmh/2KFJIK6TpKRprqT5DeYsMX0KyQPMI0VjbPaRrS3IK1ZmXtK/UvKupgsUY0YbUnxdXlb5zxRjZebOZvMeEgRFvrBhRY9TYIqXWgYr07IgiMz9k8JfpP4t4nsYBwkGRQOjonS4+S7Js3UFOYUcvmptXRAw6T3OfNA9JMCh9Zxg/LzvfaQ7/q4lCY9QYscYbkxphmJG0VZy7omK9c1raqFu/pf3n6cKk1vdraT22TxGax2ge0zQ2TYSJMCVMCYkQuwzml1Isyirkiq+Jq5DMCAnhiJRWi0Fmfix7PiQzD0oUiqgxYiSRlgvJGOOdjcusdRN4l2i0Us+8Tcdep80Fre3RnnNJqlp/gfJmbKAekgV8FbeAb2YZS1Y8jJAIE0KAWMRkhdsWDXRW7HwDrYmvo01BsD1EY1IoC8jsY3Lw83L0dvENE0YiPkVvRCXfhBpZyer0SN3icyqhd7E60c1f9GveyewuLUxofR+FNWoipu/XaCWFNYS9HUQJzuPn8TV8I6sltkoMXdbxeWZhMZHYMrYXG2UmbM7IzPfl2Fdl8k5J6iY0YoPcYZJ8gLWpDBOcvvxhIeMJfdzQvgv8xQ9rs6L1F7DD2reeff+kO96BKWk4SnGC4gZKZ1LeRHEdhdMIxwkKmG7AekL/kbTz3Twk9d1UH5XZB2TuQanvFUUCTBCJeGONMWoksUaNyWsG6aFM2cAmlx2/WXRcy2vgvfdS9Bc+rOWzdep/deCX1Dd45GKdfzbNQBYDC/oJx4jGCccJxwiHsf0EA9hepJBVWTTGN/DzJNMSH6Oxn8ZeaR4gnhSfJXtirYgYo2IkRW8lNhabog+wliAbR0RJziXJIjrxakKJF8zsg75vCwNXEEY8/3md3y3GqvpuglfUk8ySzLbr46fUObFgbU5FaaaZOomz4owlsBn6ICCwBOkgiIgkX1Q0X1izRqzPNvaVbbL6dzBWa4fY92kRyY8xqujSKtmJug5LFuzWz1WRlP5dtuyJGKM502eKD4IcfUCY3kOCIKIgi9mv1buHRAPxlW3SPKY94/LcZ6gfUmtRt1znS0/hOGya6rbu7Uul2wKZ24RYmyImDIlCgpAoILTrOaPjNEXXAPCKBBpXqO1iZjsHPqf4rjaj/EKLcEePsetQosGApAGa3lveEhKGhCFRRCHKDlEXChSDiEK31jU/gGM83iAuEWvl2LfFoybdiGrXEdv/R0166ZFKaZ9ozdjGtsToPAIeZZIUgiLFPAJbZ1ay83OmdVDHaWBFRbxvnwl72V+SHUxoh2+nEVoWSBXfugcFCq1zja312GJT9SuS3tWJ5knrIvWfqikW9as71d+JXsgoP5Uh959MgCLFIsUCxf8DMkhReJNFtL8AAAAASUVORK5CYII=
// @match        https://kick.com/*
// @match        https://www.kick.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_addValueChangeListener
// @grant        GM_listValues
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        unsafeWindow
// @connect      translate.googleapis.com
// @connect      api-free.deepl.com
// @connect      api.deepl.com
// @connect      raw.githubusercontent.com
// @run-at       document-start
// ==/UserScript==

(function () {
  'use strict';

  // KickChatFeatures — Geliştiriciler: KaganB (Co-developed with Claude)
  // Not: @name eski adı korur. Tampermonkey betiği @name + @namespace ile tanır; ad değişirse kayıtlı veriler yeni betikte görünmez.
  const LOGO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAATcElEQVR42q2aeZAdV3XGf+fe7n7L7KsWa2RJlmxZlvcNMI5XYidFAlTFQAhQCQmmjIFiSVKkEqACSUgoEgihKJMQQhZDKCCJcSB22UGADTa25Q1jWZLlRfs2y5t5M2/pvvfkj+5+y8xIWMSvunruW+b2d7bvnnvOldfzxgb1OvVGdjWaNGOaMXFM7EgSEofzeIdTvKIer6iiQHrvHJzSS5D03n0Zg7HY/ApCwogoJCpQKFAsUSpSKlMu0xOkuJsZ7jghcSQOl4JuYfV4uhF3vn4x9MvOIED+REEMJh17nMc5nCOJiQOCmLhJI6hRi2k22gLESVvrmQwtMV4Wrf88STIZ0vk93uA93uENzpEkWEsSE1saBhM0qOcOk1ngJOgzGQTtAL9YDMmBLPv2BOpPfSkdtNTUMr7BO5zFJDhDYombGIORXIA4h57el0FPx6So74JkwAgKTk8I3QiS/yD9PeC0/S2iqqIZ+lSM3JGMxws+wRlcQpJCNxhB7DCjnegdzrdjwC31H0LR1UXKlppPNYaSBwgA4yGDIXMue9sfoEqiLefIfu9zMUVQFdXOaM6+6boWfZJpyA4ylBAnxA6XkOSBkkJv4VbNHuJ1ZcTdF/LB9cw0eHQW4KI+blnLdUP8qMIHJrjtfLaU+NZRBgM+eyYf2cDbVnHVMIln5wLAub3cPMF1Q+yrM50A8r61fPwsWRXxwDRickkyxItoKgXe0kYQ03Q5aJdHest/UvJpuT6qFA1rCjpQYiRUoGT49CauWcuP9vORPVw5xIYB9lQA3jPBu86AGJTLR3nrBH/0NH/5IlcM8IktEPOTCs/VWF3gYxsY7uObB1HFgmvFVepC+Ay9cx3km9rS5AEQu5xAl0ffCgCvGnvUkyjAm1Zw9QiNKh/chULd4RNiBXhFP055vMKVD/OF51DloxsoGqYTkiZJTNGg8PZVDJXZOalfOwyivoMtsjDQdBVqXSnTJMQxzSAm1oynWh7vfU78XfyjgOiCo+YR0V5LJNy6Bgm5ez8PzeY6yRVkBWvYUeX+GXYv8NZV9EScXqTpCQwIC46hkFsnVJDP76OaYC0u8470oZKTqSDpHVwnRwWOpJNwctdfgr4VpLMJkzETwoDl6iEuHsLHfPLFkxG7FQKh12IKlGzuHTAZ8+HTOW2A7Uf5x4MYUe9bNNoagAfjW1Hfzb9BQtLKDjpJcyl6TWerO441FVhT5LdWIhHfepEHK4RCrDnPaJtGU7qsOj67l7Eix5psLoMwFXP5ALeuZb7G7+/WmhNj8mcsXSK9X7xsty3gcsZNP23nOanQHXMpBjw6l4DnsgFKBjw75nMuVwIBSHIabK0Dc44P7c6mKZvs0w+spSfi2Vl+Ws0YomNRWyKGLjJCitN0+I/X7kV3mawh/RMJKGsKjITg+NVRhCxwSzazUhoDrbtAIJRMG9tgwIYeNOG0AisjFJWuhy5aj2l7eGdAJ2ZZ9G3O6RggqCoGRkNQPBgDnq29bCjhFYH+AJRZB2TWKJrMDommax+uO7koRWzpQXKLdeirRaapg2hGML5TDNMJ3Z/UAtm4P2A8AiUwfOcoMzGFiEv6AXosQwHAZJwL4BkKMww9ltEQSe2jBAF3HOHxWQi4fmRpZtWhPjpNkXNmJkNqAV0mYztRltZv6QvA8LM5bn6Gg3UwbQFSC0zHWc6DMh4xFKDwsQ08+WreMM6RJoDzvH8X904B/MoIg0Fmw+Vl6LxShszsYJZyzlJNdEkSGUIB4a5JDjZ4oALCRX2ZyksGlJoHSBSU8ZA1RQQqMav6uLSf2QSUesyhJt+dhJiJHt68IltDTmCHDklo+XwmwAmC5gQZv8uTykAQuPM4JFzQx4qIWDMEKYyqQ5WBkLEQhafm8TErI5qKeowwGnL/DE/PooZbJ+i3LSMs1eDSKxXDnMhnFiu+FXbVhIrDKX0WhR9M83yVwRJXDDKb0FScUjYAj84iIIbfGKdoGA2zeeqeusMpBSFRvnYYcZzTxxu7jLCs+paKYZaFe7Kt1kzCbIItsLGcvb1nClPiXach4BVb4LQiwBcPsqOCDbnldB69nL/ahFF+OINAKaI3yrB+4yjVJhLx7jUUDK5thGV3f4s8xZ7a7jbNRAYDjtXZNskDFQT2N/AxRxo8WGHAMtlg2ySPVZlN+PYxRgNWhqwrkcBX9vPpFykYBg3bprhnippnKiYQ+gQD981wtIlhCX3IsuN2wv2L724FWipL1+nW5wZJKX9NxHiBasKztTYvLn1FgggNf/ISxqKx/IKgjYgBr+qWbh+lW4Gy3I5YsEjrcxF1L0mHi9Xfufi91DpOurC69mfFtZS3UD6T4nqildg+TAH1+AWSWZJJmkdpHpL4uCYVXBU3RzJNPL1ELoNIRpMvXQw5Jegt3LZMzwUMXcvQtfReRGGg7bfaYYhO02SXw9VJpmnsY2En809T20ltD/W9uLmOp1nU83Nt8lItIDaDbkoMXsnwaxm+jp4t6e6PZI6kgq+hDjxIh1o0V61FAiRAQkwBU8ZGGBDwkDSov8DcQ0x/j8p91Pacghjy891dwGP7WfUOVv8efecgkCjNwySVTCrbgyliIiRIM4gOUvPg0CS7fII20BhNUI8YpIDtIRgkCAAaFSo/ZvIOjt9B83CX+k5ZADFpBYixm1j/pwycjYP6YZIpxGAHCQaxxcUL3Ut/jII28TXcPG4BbSIR4RjRAAZqhzhwG/s/RzJzMhnk5G4TjrLxr1n9doCFfSQzBAOEY9hSu/x3CtGkyzy87W6Kq5JM4+YxJYprCQ2zO9j1PqbvPaEMchL0vRey5V8Y2Eq9Qn0/QR+F0xDbgVvg5SqIdpCLKskU8SSmRGkCTdj5Xg7etrwM9kToB6/mvDspr6O6F1ehuI7CKGrykpK8fOhZEveCLROO4GrUDxEOMv7rNI4x9xBiF5vRLuv3g9dy3n8RDjH/LLZIaR0mRPXEuLWbMuWkpeeTWy8vpABBH6ZAfS+2j/HXUnmY2i6kO9GQpeh7zuHCHxCNUN1FNEI4gnddxKu+Xd0Ts9x66zNp0x+L6aoGdhYukA6ilAycSLaqeI8YkiqN/fRuZuEFtl9CPNUVTnbRqmAizvkm/WdR3U04QjQCYA3GYNNysGSDtDqcFW6aNA9hQiRAPdZmv0GwJoNsBJ+AEk+jio2yRShIp0pnU4xQP8jkPXhHtAIUW0AdzSn6TieuM7Oty5HsosVv5TtY924WjiBQWIUocz9l13s58k0m7yaexfQw+xjNaWovML+b0jq0yc9u4oWP0nsh8zt4+k3UnqNxmHgO28fsw2AIB3jmnVSfpHg6j13JoduY/iHlsymsoPIIC3uYe4pD/4xfQIo8fiWH/p5j/0n/ZZTX4R1hH80D2CHKmzn8Fdz8Ug9MldHP5bu51nHpU1ztuCrhemXrnQClTRQmGH0d6z/Z/qfei7hOueyZ7N/X/wWXPsHo67NvwxVs+TrAlq9yjQKseBuX7gAYvpHSJvou56ompU15KlTivLtYfSsYzr+X8ibGf5PrlatirlGuOMor93G9suKtmbpbGXDm/cDQDfRtpHaEcKQdK7aEWDZ/mVc9z9bbEQvCOf/BRfdxzr8jMP80doDCaSzsYOg8zvkGwQCrb+Gy7xEMgmCKKEhEOIrGYFj/SdZ/grmf0JxEE4au4/InuHw3IzdQ+QE9W1lxHX2vRAIUMCgEw1myNPJrXTEQdJph8BpEcRVKG7PypIKEqMPHBBZ6MsGGb6SnRAME5h6huJZwjOYRvJJUSGYprmNwC/NHQJEQn6BNwlGSafCEI9m+XwRfp7iBkfNogANTov4icwfZ8Ocg+LRcpBiLBCSevosxJXwtIwbTKtsBPWfjBATTIZcpANT2UDuK80gIULmP44/RPA4w9xA9W4lWkkyCoEm24Ut8Nq2J8HWAaAXNIwD1Zzn6daLVhCOoo3GAYz9h6gEsDN9IfJT9f0tpDcXTMj22fCyZo7CGwqq22xtBRARFAsIxfMu9WqwXAOy6mftXMLmNcBjgyRt45CLmdwBUn6T3AoJ+4ikUNAEwYQfDBmgDIBgmmQZ4/FqO38H6T2ADTImp7/LwK9jzhwiseQ+9l7LvUxy8HZNrNhMgwtcICoRjLdbMHyKICTCFtJTdHd4hwPhbOP2PKU7gmwDrPs5ZX6J3K/U54qMMvYbSBppHl2QZ+T1NAWwvyQzAxs9QXM+Rf8Mrfp7Bqzn/Ljb9DQmUxzn/25Q28ux7qB3KipctytQYQYJeSXtrdHQj8E1x02KMaNwtQAAwfhOb/4z+M/ELAKtvYeJ3KQyxsAfg4N9x/A58jeZcZsBUc9nYZQJIiFsA2PB+xm5iZlv2triOlTfQfymaMPUYQS+bv0Iyw7E7CFpTgaiIiORGbrOQqIgV9VSfIFDEi487dm2CWNwscZJnE+Drmanqz4FQeYDGAcTQ2JfFTFrBTSlLImwPGMQggliSBAlB0BgJ27Mls2y/iGP/w/AVSEDzQJcmNcYUcJr6oYiKIKazazl9r6hge3AzmHzPrT5ToQRZLiSWZJL53VSfp/oEJuJVT3P+3WjC/A6kAPlGwpRAqTzAoS+Bp3wm8XQ2lboszEwBV6V+nKn78QuEo7zwUR5/A5owcEWWr4hKqjXbQzIl8WERQEWQIOvkeBGofF/rUxKu0MZeorG0yUMwoEOvIVqdZ2IJ6njiOuIpxt9INMHQDaCE4wy8Gl/NdnC+gYfSBorref7DmBJrP0zvSspnMXxjVgowJdw8EjL53zx0IY39XLCNs77Mnj9g4Sk2fIrRG8T5LHFQFV8jKDPzmDSPZ+0UQSQkzAoaRhPP1tt19Vuo/IzSGSrFPGPLe/NGqD7D5J2ox/bTdwnljZgippS5qY9BOPgFSlsYvR6FynYq36fvFQxdkaU6adPL15nbTs+5HPoHqtsxPRTXs/K3Ka8miTGhBGR9UFREcPM09jOwWfb8Oc/+iYQWnAASEWWFLauJY/QGveAuakfVLVBap2niqQqmXbCy7aSzXYPoZF7b0bpvZaI+z6VVM/Iz3al3usH3HmMERV2qe8FjAhZ2SjRO2CePvpKZRySw4AUVI+Rh4EwgMv09mXmQ0ri4WXwjTYgRIfXCNA2OXXalDc2lu8rEt8tv3mdt0BalZtSddnNpt1zS/zIiKW+KkRS9DaR5RHBSGpLJ78jsdhMaETUiRkRsRETe3xGLS/DHWfFmIaC+l2icVtNN0j2fICa7TrQ1E+lSrCy7DZKOtULyZam1Y1BBEYO10jxMfFh6z5ZkTp55m8RHxFgjmh/2KFJIK6TpKRprqT5DeYsMX0KyQPMI0VjbPaRrS3IK1ZmXtK/UvKupgsUY0YbUnxdXlb5zxRjZebOZvMeEgRFvrBhRY9TYIqXWgYr07IgiMz9k8JfpP4t4nsYBwkGRQOjonS4+S7Js3UFOYUcvmptXRAw6T3OfNA9JMCh9Zxg/LzvfaQ7/q4lCY9QYscYbkxphmJG0VZy7omK9c1raqFu/pf3n6cKk1vdraT22TxGax2ge0zQ2TYSJMCVMCYkQuwzml1Isyirkiq+Jq5DMCAnhiJRWi0Fmfix7PiQzD0oUiqgxYiSRlgvJGOOdjcusdRN4l2i0Us+8Tcdep80Fre3RnnNJqlp/gfJmbKAekgV8FbeAb2YZS1Y8jJAIE0KAWMRkhdsWDXRW7HwDrYmvo01BsD1EY1IoC8jsY3Lw83L0dvENE0YiPkVvRCXfhBpZyer0SN3icyqhd7E60c1f9GveyewuLUxofR+FNWoipu/XaCWFNYS9HUQJzuPn8TV8I6sltkoMXdbxeWZhMZHYMrYXG2UmbM7IzPfl2Fdl8k5J6iY0YoPcYZJ8gLWpDBOcvvxhIeMJfdzQvgv8xQ9rs6L1F7DD2reeff+kO96BKWk4SnGC4gZKZ1LeRHEdhdMIxwkKmG7AekL/kbTz3Twk9d1UH5XZB2TuQanvFUUCTBCJeGONMWoksUaNyWsG6aFM2cAmlx2/WXRcy2vgvfdS9Bc+rOWzdep/deCX1Dd45GKdfzbNQBYDC/oJx4jGCccJxwiHsf0EA9hepJBVWTTGN/DzJNMSH6Oxn8ZeaR4gnhSfJXtirYgYo2IkRW8lNhabog+wliAbR0RJziXJIjrxakKJF8zsg75vCwNXEEY8/3md3y3GqvpuglfUk8ySzLbr46fUObFgbU5FaaaZOomz4owlsBn6ICCwBOkgiIgkX1Q0X1izRqzPNvaVbbL6dzBWa4fY92kRyY8xqujSKtmJug5LFuzWz1WRlP5dtuyJGKM502eKD4IcfUCY3kOCIKIgi9mv1buHRAPxlW3SPKY94/LcZ6gfUmtRt1znS0/hOGya6rbu7Uul2wKZ24RYmyImDIlCgpAoILTrOaPjNEXXAPCKBBpXqO1iZjsHPqf4rjaj/EKLcEePsetQosGApAGa3lveEhKGhCFRRCHKDlEXChSDiEK31jU/gGM83iAuEWvl2LfFoybdiGrXEdv/R0166ZFKaZ9ozdjGtsToPAIeZZIUgiLFPAJbZ1ay83OmdVDHaWBFRbxvnwl72V+SHUxoh2+nEVoWSBXfugcFCq1zja312GJT9SuS3tWJ5knrIvWfqikW9as71d+JXsgoP5Uh959MgCLFIsUCxf8DMkhReJNFtL8AAAAASUVORK5CYII=';
  const CREDIT = 'KickChatFeatures';
  const BACKUP_ONLY = false; // __BACKUP_ONLY__ (eski adlı sürümde true: sadece yedekleme, yedekten yükleme yok)

  // Dosya düzeni (yukarıdan aşağı):
  //   1. Ayarlar                  9. Kullanıcı paneli
  //   2. Yardımcılar             10. Yanıt zinciri
  //   3. Tercihler               11. Favoriler
  //   4. Depolama                12. Kick kartına bağlama
  //   5. Sekme liderliği         13. Kontrol penceresi ve düğmeler
  //   6. Satır okuyucu           14. Olaylar
  //   7. Kayıtçı                 15. Menü komutları
  //   8. Arayüz temeli           16. Başlatma

  // =====================================================================
  // 1. AYARLAR
  // =====================================================================
  const MAX_MSG_PER_USER = 500;     // Bir kullanıcı için saklanacak en fazla mesaj (eklentiyi kullananın kendi hesabı hariç: sınırsız)
  const MAX_USERS = 5000;           // Kanal başına saklanacak en fazla kullanıcı
  const MAX_EMOTES = 3000;          // Kanal başına saklanacak en fazla emote resmi
  const KB_TAG = 'K\u200bagan\u200bB'; // imza (pencerelerde ve hata ayıklama çıktısında kullanılır)
  const SAVE_DEBOUNCE_MS = 15000;   // Kaydetme gecikmesi (kanal verisi her seferinde bütün olarak yazıldığı için seyrek tutulur; sayfa gizlenirken/kapanırken hemen kaydedilir)
  const STORAGE_PREFIX = 'kch_v1_'; // Depolama anahtarı öneki
  const CLOSE_ON_OUTSIDE_CLICK = false; // true: sayfada başka bir yere tıklayınca panel kapanır
  const CLOSE_WITH_CARD = false;        // true: Kick'in kartı her kapandığında panel de kapanır (false: sadece kartın ✕ düğmesiyle kapanırsa kapanır)
  const PANEL_MAX_HEIGHT = 320;         // Panelin en fazla yüksekliği (px). Uzun geçmiş içeride kaydırılır
  const CHAIN_MAX_HEIGHT = 340;         // Yanıt zinciri penceresinin en fazla yüksekliği (px)

  const LOAD_PHASE_MS = 6000;           // Sayfa açılışında Kick'in eski sohbeti yeniden çizdiği kısa süre
  const FRESH_MAX_AGE_MIN = 2;          // Kick saati şimdiden bundan eskiyse mesaj "canlı" sayılmaz (dakika)
  const LEADER_TTL_MS = 7000;           // Lider sekmenin "buradayım" işareti bu süreden eskiyse ölmüş sayılır
  const DEBUG_LOG_MAX = 300;            // Hata ayıklama günlüğünde tutulacak olay sayısı

  const DISABLED_KEY = 'kch_disabled';  // kanal -> true (kapatılmış kanallar)
  const FAVIDX_KEY = 'kch_favidx';      // kanal -> favori mesaj sayısı (favoriler penceresindeki kanal listesi için)
  const VER_KEY = 'kch_lastver';        // güncelleme notları en son hangi sürümde gösterildi
  const INTRO_KEY = 'kch_intro';        // kısa rehber gösterildi mi
  const ALL_KEY = 'kch_all';            // kanal -> true (o kanalda herkesin mesajı kaydedilir; yoksa sadece kendi hesapların)
  const LEADER_KEY = 'kch_leader';      // kanal -> { id, ts, vis } (kayıt yapan sekme)
  const SELF_KEY = 'kch_self';          // eklentiyi kullananın giriş yaptığı Kick hesapları (liste)
  const FSCHAT_KEY = 'kch_fschat';      // tam ekranda sütun chat (true | false, varsayılan açık)
  const LANG_KEY = 'kch_lang';          // arayüz dili ('tr' | 'en')

  // Kick'in mesaj satırı ve kullanıcı adı butonu
  const ROW_SEL = 'div[data-index]';
  const NICK_SEL = 'button[data-prevent-expand][title], button.font-bold[title]';

  // =====================================================================
  // 2. YARDIMCILAR
  // =====================================================================
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

  // /batujnax            -> batujnax
  // /popout/batujnax/chat -> batujnax
  const channelSlug = () => {
    const p = location.pathname.split('/').filter(Boolean);
    if (p[0] && p[0].toLowerCase() === 'popout' && p[1]) return p[1].toLowerCase();
    return (p[0] || 'genel').toLowerCase();
  };

  // Ana sayfa ('/') bir kanal değil: Kick orada öne çıkan yayının sohbetini gösteriyor, ona kayıt/panel/düğme uygulanmaz
  const noChannel = () => location.pathname.split('/').filter(Boolean).length === 0;

  // Kullanıcı adı -> kayıt anahtarı. '__proto__' gibi adlar düz nesneyi bozmasın diye önek alır.
  const ukey = (n) => {
    const k = String(n).toLowerCase();
    return k === '__proto__' || k === 'constructor' ? '~' + k : k;
  };

  const getUser = (data, key) => (own(data.users, key) ? data.users[key] : null);

  const dayKey = (ts) => new Date(ts).toDateString();
  const fmtTime = (ts) => new Date(ts).toLocaleTimeString(LOCALES[lang], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const fmtDate = (ts) => new Date(ts).toLocaleDateString(LOCALES[lang], { day: '2-digit', month: '2-digit', year: 'numeric' });
  // DOM kısayolu: etiket + sınıf + (isteğe bağlı) metin
  const h = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  // Her çağrıda, zaman damgası bir önceki çağrıdan farklı bir güne düştüyse true döner
  const dayChangeDetector = () => {
    let last = '';
    return (ts) => {
      const k = dayKey(ts);
      if (k === last) return false;
      last = k;
      return true;
    };
  };

  const hasTextSelection = () => {
    const s = window.getSelection && window.getSelection();
    return !!(s && String(s));
  };

  // Öğe görünür mü (gizlenmemiş ve tamamen saydam değil)
  const isShown = (el) => {
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) !== 0;
  };

  function downloadFile(name, content, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }

  const svgIcon = (paths, size, stroke, width, style) =>
    '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="' + stroke +
    '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"' +
    (style ? ' style="' + style + '"' : '') + '>' + paths + '</svg>';
  const ICON = {
    copy: svgIcon('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>', 14, 'currentColor', 2),
    check: svgIcon('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 14, '#53fc18', 2.4),
    down: svgIcon('<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>', 13, 'currentColor', 2),
    lock: svgIcon('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', 15, 'currentColor', 2),
    unlock: svgIcon('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-1.5"/>', 15, 'currentColor', 2),
    star: svgIcon('<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/>', 15, 'currentColor', 2),
    starOn: svgIcon('<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/>', 15, '#f5c518', 2, 'fill:#f5c518'),
    close: svgIcon('<path d="M18 6 6 18"/><path d="M6 6l12 12"/>', 16, 'currentColor', 2),
    backup: svgIcon('<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"/><path d="M10 13h4"/>', 16, 'currentColor', 2),
    upload: svgIcon('<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M5 21h14"/>', 16, 'currentColor', 2),
    download: svgIcon('<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>', 16, 'currentColor', 2),
    trash: svgIcon('<path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/>' +
      '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>', 16, 'currentColor', 2),
    chat: svgIcon('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', 16, '#53fc18', 2, 'flex:none'),
    reply: svgIcon('<path d="M9 14 4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>', 12, 'currentColor', 2.2),
    globe: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>', 16, 'currentColor', 2),
    help: svgIcon('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>', 16, 'currentColor', 2),
    chevron: svgIcon('<path d="m9 18 6-6-6-6"/>', 16, 'currentColor', 2),
    back: svgIcon('<path d="m15 18-6-6 6-6"/>', 16, 'currentColor', 2),
    fsChat: svgIcon('<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>', 16, 'currentColor', 2),
    gear: svgIcon('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>', 16, 'currentColor', 2),
    shield: svgIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', 16, 'currentColor', 2),
    refresh: svgIcon('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>', 16, 'currentColor', 2),
    search: svgIcon('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>', 16, 'currentColor', 2),
  };

  // Hata ayıklama: son kararların kısa günlüğü (Tampermonkey menüsünden indirilir)
  const dbgLog = [];
  function dbg(ev, info) {
    dbgLog.push(Object.assign({ t: new Date().toISOString().slice(11, 23), ev }, info));
    if (dbgLog.length > DEBUG_LOG_MAX) dbgLog.shift();
  }

  // =====================================================================
  // 3. TERCİHLER (kanal bazlı kapatma, kayıt kapsamı, dil)
  // =====================================================================
  const readMap = (key) => {
    try { const v = JSON.parse(GM_getValue(key, '{}')); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; }
  };
  const writeMap = (key, m) => { try { GM_setValue(key, JSON.stringify(m)); } catch (e) { /* yoksay */ } };

  const prefs = { disabled: readMap(DISABLED_KEY), all: readMap(ALL_KEY) };

  const isDisabled = () => {
    if (noChannel()) return true;
    const s = channelSlug();
    return own(prefs.disabled, s) && !!prefs.disabled[s];
  };

  function setDisabled(slug, off) {
    if (off) prefs.disabled[slug] = true; else delete prefs.disabled[slug];
    writeMap(DISABLED_KEY, prefs.disabled);
  }

  // Varsayılan: sadece kendi hesapların kaydedilir. Kanal için açılırsa herkesin mesajı kaydedilir.
  const recordsEveryone = (slug) => own(prefs.all, slug) && !!prefs.all[slug];

  function setRecordAll(slug, on) {
    if (on) prefs.all[slug] = true; else delete prefs.all[slug];
    writeMap(ALL_KEY, prefs.all);
  }

  // Eklentiyi kullananın kendi hesapları: mesaj sınırı uygulanmaz. Adlar SADECE senin giriş yaptığın hesaptan,
  // Kick'in üst çubuğundaki profil düğmesinden okunur (sohbette görülen kişiler eklenmez). Menüden elle de eklenebilir.
  // Popout / tam ekranda üst çubuk olmadığı için liste saklanır.
  let selfNames = [];
  try {
    const raw = GM_getValue(SELF_KEY, '');
    const v = Array.isArray(raw) ? raw : (typeof raw === 'string' && raw.charAt(0) === '[' ? JSON.parse(raw) : (raw ? [raw] : []));
    selfNames = v.map((n) => ukey(n)).filter(Boolean);
  } catch (e) { /* yoksay */ }

  // Yeni hesap eklenirse true döner
  function addSelfName(name) {
    const k = ukey(String(name || '').trim());
    if (!k || selfNames.indexOf(k) >= 0) return false;
    selfNames.push(k);
    try { GM_setValue(SELF_KEY, JSON.stringify(selfNames)); } catch (e) { /* yoksay */ }
    return true;
  }

  function clearSelfNames() {
    selfNames = [];
    try { GM_setValue(SELF_KEY, '[]'); } catch (e) { /* yoksay */ }
  }

  const isSelf = (userKey) => selfNames.indexOf(userKey) >= 0;
  const msgLimitFor = (userKey) => (isSelf(userKey) ? Infinity : MAX_MSG_PER_USER);

  // ---- Arayüz dili ----
  // Tüm görünen metinler buradaki sözlüklerde. tr(anahtar, { değişken }) o anki dilde metni döner;
  // bir anahtar o dilde yoksa Türkçesi kullanılır. Yeni dil eklemek için LANGS, LOCALES ve I18N'e bir giriş yeterli.
  // Bayraklar: Windows'ta emoji bayrak görünmediği için küçük SVG çizimleri (viewBox 30x20)
  const FLAGS = {"tr":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#E30A17\"/><circle cx=\"11\" cy=\"10\" r=\"5\" fill=\"#fff\"/><circle cx=\"12.4\" cy=\"10\" r=\"4\" fill=\"#E30A17\"/><polygon points=\"16.60,7.30 17.21,9.17 19.17,9.17 17.58,10.32 18.19,12.18 16.60,11.03 15.01,12.18 15.62,10.32 14.03,9.17 15.99,9.17\" fill=\"#fff\"/>","en":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#012169\"/><path d=\"M0,0L30,20M30,0L0,20\" stroke=\"#fff\" stroke-width=\"4\"/><path d=\"M0,0L30,20M30,0L0,20\" stroke=\"#C8102E\" stroke-width=\"1.6\"/><rect x=\"12\" y=\"0\" width=\"6\" height=\"20\" fill=\"#fff\"/><rect x=\"0\" y=\"7\" width=\"30\" height=\"6\" fill=\"#fff\"/><rect x=\"13.2\" y=\"0\" width=\"3.6\" height=\"20\" fill=\"#C8102E\"/><rect x=\"0\" y=\"8.2\" width=\"30\" height=\"3.6\" fill=\"#C8102E\"/>","pt":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#009C3B\"/><polygon points=\"15,2 27,10 15,18 3,10\" fill=\"#FFDF00\"/><circle cx=\"15\" cy=\"10\" r=\"4.4\" fill=\"#002776\"/>","de":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"6.72\" fill=\"#000\"/><rect x=\"0\" y=\"6.67\" width=\"30\" height=\"6.72\" fill=\"#DD0000\"/><rect x=\"0\" y=\"13.33\" width=\"30\" height=\"6.72\" fill=\"#FFCE00\"/>","fr":"<rect x=\"0.0\" y=\"0\" width=\"10.05\" height=\"20\" fill=\"#0055A4\"/><rect x=\"10.0\" y=\"0\" width=\"10.05\" height=\"20\" fill=\"#fff\"/><rect x=\"20.0\" y=\"0\" width=\"10.05\" height=\"20\" fill=\"#EF4135\"/>","it":"<rect x=\"0.0\" y=\"0\" width=\"10.05\" height=\"20\" fill=\"#009246\"/><rect x=\"10.0\" y=\"0\" width=\"10.05\" height=\"20\" fill=\"#fff\"/><rect x=\"20.0\" y=\"0\" width=\"10.05\" height=\"20\" fill=\"#CE2B37\"/>","ja":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#fff\"/><circle cx=\"15\" cy=\"10\" r=\"6\" fill=\"#BC002D\"/>","es":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"5.05\" fill=\"#AA151B\"/><rect x=\"0\" y=\"5\" width=\"30\" height=\"10.05\" fill=\"#F1BF00\"/><rect x=\"0\" y=\"15\" width=\"30\" height=\"5.05\" fill=\"#AA151B\"/>","ru":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"6.72\" fill=\"#fff\"/><rect x=\"0\" y=\"6.67\" width=\"30\" height=\"6.72\" fill=\"#0039A6\"/><rect x=\"0\" y=\"13.33\" width=\"30\" height=\"6.72\" fill=\"#D52B1E\"/>","ar":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#006C35\"/><rect x=\"8\" y=\"5.5\" width=\"14\" height=\"2\" fill=\"#fff\"/><rect x=\"7\" y=\"13.2\" width=\"16\" height=\"1.3\" fill=\"#fff\"/>","ko":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#fff\"/><path d=\"M10,10a5,5 0 0 1 10,0a2.5,2.5 0 0 1 -5,0a2.5,2.5 0 0 0 -5,0z\" fill=\"#CD2E3A\"/><path d=\"M10,10a5,5 0 0 0 10,0a2.5,2.5 0 0 0 -5,0a2.5,2.5 0 0 1 -5,0z\" fill=\"#0047A0\"/><g transform=\"translate(6.5 4.5) rotate(-56)\"><rect x=\"-2.2\" y=\"-1.6\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/><rect x=\"-2.2\" y=\"-0.5\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/><rect x=\"-2.2\" y=\"0.6000000000000001\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/></g><g transform=\"translate(23.5 4.5) rotate(56)\"><rect x=\"-2.2\" y=\"-1.6\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/><rect x=\"-2.2\" y=\"-0.5\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/><rect x=\"-2.2\" y=\"0.6000000000000001\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/></g><g transform=\"translate(6.5 15.5) rotate(56)\"><rect x=\"-2.2\" y=\"-1.6\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/><rect x=\"-2.2\" y=\"-0.5\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/><rect x=\"-2.2\" y=\"0.6000000000000001\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/></g><g transform=\"translate(23.5 15.5) rotate(-56)\"><rect x=\"-2.2\" y=\"-1.6\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/><rect x=\"-2.2\" y=\"-0.5\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/><rect x=\"-2.2\" y=\"0.6000000000000001\" width=\"4.4\" height=\"0.7\" fill=\"#000\"/></g>","zh-CN":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#DE2910\"/><polygon points=\"5.00,2.00 5.67,4.07 7.85,4.07 6.09,5.35 6.76,7.43 5.00,6.15 3.24,7.43 3.91,5.35 2.15,4.07 4.33,4.07\" fill=\"#FFDE00\"/><polygon points=\"10.34,1.06 10.32,1.79 11.00,2.03 10.30,2.24 10.28,2.96 9.87,2.36 9.17,2.56 9.62,1.99 9.21,1.38 9.89,1.63\" fill=\"#FFDE00\"/><polygon points=\"12.64,3.43 12.37,4.11 12.93,4.57 12.20,4.52 11.93,5.20 11.75,4.49 11.03,4.44 11.65,4.06 11.47,3.35 12.03,3.82\" fill=\"#FFDE00\"/><polygon points=\"12.87,6.50 12.38,7.04 12.74,7.67 12.08,7.37 11.59,7.91 11.67,7.19 11.01,6.90 11.72,6.74 11.79,6.02 12.16,6.65\" fill=\"#FFDE00\"/><polygon points=\"10.98,9.03 10.34,9.37 10.47,10.08 9.95,9.58 9.31,9.92 9.62,9.27 9.10,8.76 9.82,8.86 10.14,8.21 10.27,8.93\" fill=\"#FFDE00\"/>","zh-TW":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#FE0000\"/><rect x=\"0\" y=\"0\" width=\"15\" height=\"10\" fill=\"#000095\"/><circle cx=\"7.5\" cy=\"5\" r=\"3.2\" fill=\"#fff\"/><circle cx=\"7.5\" cy=\"5\" r=\"2.5\" fill=\"#000095\"/><circle cx=\"7.5\" cy=\"5\" r=\"2.1\" fill=\"#fff\"/>","nl":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"6.72\" fill=\"#AE1C28\"/><rect x=\"0\" y=\"6.67\" width=\"30\" height=\"6.72\" fill=\"#fff\"/><rect x=\"0\" y=\"13.33\" width=\"30\" height=\"6.72\" fill=\"#21468B\"/>","pl":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"10.05\" fill=\"#fff\"/><rect x=\"0\" y=\"10.0\" width=\"30\" height=\"10.05\" fill=\"#DC143C\"/>","uk":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"10.05\" fill=\"#0057B7\"/><rect x=\"0\" y=\"10.0\" width=\"30\" height=\"10.05\" fill=\"#FFD700\"/>","id":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"10.05\" fill=\"#E70011\"/><rect x=\"0\" y=\"10.0\" width=\"30\" height=\"10.05\" fill=\"#fff\"/>","hi":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"6.72\" fill=\"#FF9933\"/><rect x=\"0\" y=\"6.67\" width=\"30\" height=\"6.72\" fill=\"#fff\"/><rect x=\"0\" y=\"13.33\" width=\"30\" height=\"6.72\" fill=\"#138808\"/><circle cx=\"15\" cy=\"10\" r=\"2.3\" fill=\"none\" stroke=\"#000080\" stroke-width=\".5\"/><circle cx=\"15\" cy=\"10\" r=\"0.5\" fill=\"#000080\"/>","fa":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"6.72\" fill=\"#239F40\"/><rect x=\"0\" y=\"6.67\" width=\"30\" height=\"6.72\" fill=\"#fff\"/><rect x=\"0\" y=\"13.33\" width=\"30\" height=\"6.72\" fill=\"#DA0000\"/><circle cx=\"15\" cy=\"10\" r=\"1.5\" fill=\"#DA0000\"/>","el":"<rect x=\"0\" y=\"0.0\" width=\"30\" height=\"2.27\" fill=\"#0D5EAF\"/><rect x=\"0\" y=\"2.22\" width=\"30\" height=\"2.27\" fill=\"#fff\"/><rect x=\"0\" y=\"4.44\" width=\"30\" height=\"2.27\" fill=\"#0D5EAF\"/><rect x=\"0\" y=\"6.67\" width=\"30\" height=\"2.27\" fill=\"#fff\"/><rect x=\"0\" y=\"8.89\" width=\"30\" height=\"2.27\" fill=\"#0D5EAF\"/><rect x=\"0\" y=\"11.11\" width=\"30\" height=\"2.27\" fill=\"#fff\"/><rect x=\"0\" y=\"13.33\" width=\"30\" height=\"2.27\" fill=\"#0D5EAF\"/><rect x=\"0\" y=\"15.56\" width=\"30\" height=\"2.27\" fill=\"#fff\"/><rect x=\"0\" y=\"17.78\" width=\"30\" height=\"2.27\" fill=\"#0D5EAF\"/><rect x=\"0\" y=\"0\" width=\"11.12\" height=\"11.12\" fill=\"#0D5EAF\"/><rect x=\"4.6\" y=\"0\" width=\"1.9\" height=\"11.12\" fill=\"#fff\"/><rect x=\"0\" y=\"4.6\" width=\"11.12\" height=\"1.9\" fill=\"#fff\"/>","ro":"<rect x=\"0.0\" y=\"0\" width=\"10.05\" height=\"20\" fill=\"#002B7F\"/><rect x=\"10.0\" y=\"0\" width=\"10.05\" height=\"20\" fill=\"#FCD116\"/><rect x=\"20.0\" y=\"0\" width=\"10.05\" height=\"20\" fill=\"#CE1126\"/>","hu":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"6.72\" fill=\"#CE2939\"/><rect x=\"0\" y=\"6.67\" width=\"30\" height=\"6.72\" fill=\"#fff\"/><rect x=\"0\" y=\"13.33\" width=\"30\" height=\"6.72\" fill=\"#477050\"/>","cs":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"10.05\" fill=\"#fff\"/><rect x=\"0\" y=\"10.0\" width=\"30\" height=\"10.05\" fill=\"#D7141A\"/><polygon points=\"0,0 15,10 0,20\" fill=\"#11457E\"/>","sv":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#006AA7\"/><rect x=\"9\" y=\"0\" width=\"3.5\" height=\"20\" fill=\"#FECC00\"/><rect x=\"0\" y=\"8.25\" width=\"30\" height=\"3.5\" fill=\"#FECC00\"/>","da":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#C8102E\"/><rect x=\"9\" y=\"0\" width=\"3\" height=\"20\" fill=\"#fff\"/><rect x=\"0\" y=\"8.5\" width=\"30\" height=\"3\" fill=\"#fff\"/>","fi":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#fff\"/><rect x=\"8\" y=\"0\" width=\"4\" height=\"20\" fill=\"#003580\"/><rect x=\"0\" y=\"8\" width=\"30\" height=\"4\" fill=\"#003580\"/>","no":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#BA0C2F\"/><rect x=\"8\" y=\"0\" width=\"6\" height=\"20\" fill=\"#fff\"/><rect x=\"0\" y=\"7\" width=\"30\" height=\"6\" fill=\"#fff\"/><rect x=\"9.5\" y=\"0\" width=\"3\" height=\"20\" fill=\"#00205B\"/><rect x=\"0\" y=\"8.5\" width=\"30\" height=\"3\" fill=\"#00205B\"/>","vi":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#DA251D\"/><polygon points=\"15.00,4.40 16.39,8.68 20.90,8.68 17.25,11.33 18.64,15.62 15.00,12.97 11.36,15.62 12.75,11.33 9.10,8.68 13.61,8.68\" fill=\"#FFFF00\"/>","th":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"3.38\" fill=\"#A51931\"/><rect x=\"0\" y=\"3.33\" width=\"30\" height=\"3.38\" fill=\"#F4F5F8\"/><rect x=\"0\" y=\"6.66\" width=\"30\" height=\"6.73\" fill=\"#2D2A4A\"/><rect x=\"0\" y=\"13.34\" width=\"30\" height=\"3.38\" fill=\"#F4F5F8\"/><rect x=\"0\" y=\"16.67\" width=\"30\" height=\"3.38\" fill=\"#A51931\"/>","he":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"20\" fill=\"#fff\"/><rect x=\"0\" y=\"2.4\" width=\"30\" height=\"2.2\" fill=\"#0038B8\"/><rect x=\"0\" y=\"15.4\" width=\"30\" height=\"2.2\" fill=\"#0038B8\"/><polygon points=\"15,6.3 11.80,11.85 18.20,11.85\" fill=\"none\" stroke=\"#0038B8\" stroke-width=\".8\"/><polygon points=\"15,13.7 11.80,8.15 18.20,8.15\" fill=\"none\" stroke=\"#0038B8\" stroke-width=\".8\"/>","az":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"6.72\" fill=\"#00B5E2\"/><rect x=\"0\" y=\"6.67\" width=\"30\" height=\"6.72\" fill=\"#EF3340\"/><rect x=\"0\" y=\"13.33\" width=\"30\" height=\"6.72\" fill=\"#509E2F\"/><circle cx=\"13.6\" cy=\"10\" r=\"3\" fill=\"#fff\"/><circle cx=\"14.5\" cy=\"10\" r=\"2.4\" fill=\"#EF3340\"/><polygon points=\"17.60,8.60 17.91,9.57 18.93,9.57 18.11,10.17 18.42,11.13 17.60,10.53 16.78,11.13 17.09,10.17 16.27,9.57 17.29,9.57\" fill=\"#fff\"/>","bg":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"6.72\" fill=\"#fff\"/><rect x=\"0\" y=\"6.67\" width=\"30\" height=\"6.72\" fill=\"#00966E\"/><rect x=\"0\" y=\"13.33\" width=\"30\" height=\"6.72\" fill=\"#D62612\"/>","sr":"<rect x=\"0\" y=\"0\" width=\"30\" height=\"6.72\" fill=\"#C6363C\"/><rect x=\"0\" y=\"6.67\" width=\"30\" height=\"6.72\" fill=\"#0C4076\"/><rect x=\"0\" y=\"13.33\" width=\"30\" height=\"6.72\" fill=\"#fff\"/>"};
  const FLAG_OF = (code) => (FLAGS[code] ? code : (FLAGS[String(code).split('-')[0]] ? String(code).split('-')[0] : ''));
  function flagEl(code, w, hgt, extra) {
    const sp = document.createElement('span');
    const k = FLAG_OF(code);
    w = w || 20; hgt = hgt || 14;
    if (!k) { sp.textContent = '\u{1F310}'; return sp; }
    sp.style.cssText = 'display:inline-flex;flex:none;width:' + w + 'px;height:' + hgt + 'px;border-radius:2px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.2);vertical-align:middle;' + (extra || '');
    sp.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" preserveAspectRatio="none" style="width:100%;height:100%;display:block">' + FLAGS[k] + '</svg>';
    return sp;
  }
  const LANGS = { tr: 'Türkçe', en: 'English', pt: 'Português', de: 'Deutsch', fr: 'Français', it: 'Italiano', ja: '日本語' };
  const LOCALES = { tr: 'tr-TR', en: 'en-GB', pt: 'pt-BR', de: 'de-DE', fr: 'fr-FR', it: 'it-IT', ja: 'ja-JP' }; // tarih ve saat biçimi

  const I18N = {
    tr: {
      transOn: "Bu kanalda mesajları çevir",
      transCustom: "Şu dile çevir",
      transCustomNote: "Varsayılan olarak mesajlar eklentinin (panelin) diline çevrilir. Bu seçenek açılırsa aşağıdaki dillerden birine çevrilir.",
      transSkip: "Çevrilmeyecek kelimeler",
      transSkipTip: "Yayıncı adı, oyun adı gibi çevrilmesini istemediğin kelimeleri virgülle yaz. Kanal adı ve yaygın oyun terimleri (Valorant, CS2, LoL vb. ajan, harita, silah, argo) kendiliğinden korunur.",
      transSkipPh: "örn: valorant, aspas",
      tourTr1: "Bu kanalda **diğer dillerdeki mesajların altına çeviri** ekler. Her kanal için ayrı açılıp kapanır. Kick'in **Yan Sohbet** penceresinde de çalışır.",
      tourTr2: "Varsayılan olarak mesajlar **eklentinin diline** çevrilir. Bunu işaretlersen aşağıdan **istediğin bir dili** seçersin.",
      tourTr3: "Yayıncı adı, oyun adı gibi **çevrilmesini istemediğin kelimeleri** virgülle yaz. Kanal adı, @etiketler ve Valorant, CS2, LoL gibi oyunların yaygın terimleri **kendiliğinden korunur**.",
      tourTr4: "Çeviriyi hangi servisin yapacağını seçersin: **Google** (varsayılan) ya da kendi anahtarınla **DeepL**. Altındaki satır son çevirinin **çalışıp çalışmadığını** gösterir.",
      tourSUpd: "**Güncellemeleri denetle:** GitHub'daki en son sürüme bakar. Yeni sürüm varsa yazıya tıklayıp kurarsın.",
      adBlock: "Reklam Engelleyici (Deneysel)",
      adNote: "Açtıktan sonra sayfayı yenile.",
      adWorkers: "Kanca: {w}",
      adHud: "Hata ayıklama bilgisi",
      adHudOn: "Reklam engelleme: açık",
      adHudOff: "Reklam engelleme: kapalı",
      adHudAd: "REKLAM",
      adLists: "reklamlı liste: {n}",
      adClean: "Reklam Engelleyici: {s}",
      adOk: "Çalışıyor",
      adNo: "Çalışmıyor",
      adWait: "Bekleniyor",
      updWait: "Kurulumdan sonra bu sekmeye dönünce sayfa yenilenecek",
      engStatOk: "Son çeviri: {e} ✓",
      engStatFall: "{e} çalışmadı, Google kullanıldı",
      engStatFail: "Çeviri alınamadı",
      engStatNoKey: "DeepL anahtarı yok, Google kullanıldı",
      engStatNoLang: "DeepL bu dili desteklemiyor, Google kullanıldı",
      menuSettings: "Ayarlar",
      tourBSet: "**Ayarlar:** güncellemeleri kontrol etme, yedekleme, dil ve bu rehberi yeniden başlatma burada.",
      tourAd: "**Reklam Engelleyici:** buradan açıp kapatabilirsin. Açıkken simge yeşil, kapalıyken kırmızı olur.",
      transEngine: "Çeviri motoru",
      transEngineTip: "Google: varsayılan. DeepL: kendi API anahtarını gir (ücretsiz plan yeter); anahtar yoksa ya da dil desteklenmiyorsa Google kullanılır. Mesajlar seçtiğin servise gönderilir.",
      transKeyPh: "DeepL API anahtarı (…:fx)",
      updCheck: "Güncellemeleri denetle",
      updChecking: "Kontrol ediliyor…",
      updLatest: "Güncel ✓",
      updNew: "Yeni sürüm v{v} — kur",
      updFail: "Kontrol edilemedi",
      transNote: "Başka dildeki mesajların altına çeviri satırı eklenir. Çevrilecek metinler seçtiğin çeviri servisine gönderilir.",
      transTarget: "Çeviri dili",
      transNA: "Bu sürümde kullanılamıyor",
      newsOpen: "Sürüm notları",
      copy: 'Mesajı kopyala',
      copied: 'Kopyalandı',
      favAdd: 'Favorilere ekle',
      favRemove: 'Favorilerden çıkar',
      showChain: 'Yanıt zincirini göster',
      msgOne: '{n} mesaj',
      msgMany: '{n} mesaj',
      noMatch: 'Eşleşen mesaj yok.',
      noUserMsgs: 'Bu kullanıcıdan kayıtlı mesaj yok.',
      recordAll: "Herkesin mesajını kaydet",
      noUserMsgsOff: "Bu kullanıcıdan kayıtlı mesaj yok. \"Herkesin mesajını kaydet\" kapalı.",
      exportUserTip: 'Bu kullanıcının mesajlarını dosyaya aktar (.txt)',
      deleteUserTip: 'Bu kullanıcının kayıtlı mesajlarını sil',
      close: 'Kapat',
      confirmDelete: 'Bu kişinin kayıtlı mesajları silinsin mi?',
      del: 'Sil',
      cancel: 'Vazgeç',
      searchMsgs: 'Mesajlarda ara...',
      jumpBottom: 'En alttaki mesaja in',
      chainTitle: 'Yanıt zinciri',
      chainMissing: 'Bu mesaj kayıtlı değil, yanıt önizlemesinden alındı',
      favTitle: 'Favoriler',
      favEmpty: 'Henüz favori mesaj yok. Bir kullanıcının geçmişinde mesajın yanındaki ★ simgesine tıkla.',
      onThisChannel: 'Bu kanalda:',
      switchOn: 'AÇIK',
      switchOff: 'KAPALI',
      clickEnable: 'Açmak için tıkla',
      clickDisable: 'Kapatmak için tıkla',
      downloadChannel: 'Bu kanaldaki mesajları indir',
      menuLang: 'Dil',
      fsChatShow: "Chat'i göster",
      fsColumn: "Sütun chat",
      fsPopup: "Pop-up chat",
      tabHistory: "Chat Geçmişi",
      tabFullscreen: "Tam Ekran Chat",
      tabTranslate: "Anlık Çeviri",
      fsMode: "Chat şekli",
      fsColSettings: "Sütun chat ayarları",
      popOpacity: "Arka plan saydamlığı",
      popBlur: "Bulanıklık (cam efekti)",
      popReset: "Konumu ve boyutu sıfırla",
      popSize: "Boyut",
      popSzS: "Küçük",
      popSzM: "Orta",
      popSzL: "Büyük",
      popPos: "Konum",
      posBL: "Sol alt",
      posBR: "Sağ alt",
      posTL: "Sol üst",
      posTR: "Sağ üst",
      posCustom: "Özel",
      popLock: "Konumu kilitle",
      popLockSize: "Boyutu kilitle",
      popHide: "Chat'i gizle",
      fsPopSettings: "Pop-up chat ayarları",
      introHelp: "Kısa rehber",
      introNext: "İleri",
      introStart: "Başla",
      introSkip: "Geç",
      introBack: "Geri",
      tourT3: "Chat Geçmişi'ni Aç/Kapat",
      tourB0: "Kick chat'inde bir **nick'e tıkla**: o kişinin kayıtlı mesajları Kick'in kartının altında açılır. Şimdi paneli kısaca gezelim.",
      tourB1: "Her şey **bu düğmeden** açılır.\n\nYayını tam ekran veya tiyatro modunda izlerken **oynatıcı çubuğunda** bulunur.",
      tourB2: "Sekmeler: **Chat Geçmişi**, **Tam Ekran Chat** ve **Anlık Çeviri** ayarları.",
      tourB3: "Bulunduğun kanalda chat geçmişini kaydetmeyi açıp kapatır. Kapalıyken **hiçbir şey kaydedilmez**.",
      tourB4: "Varsayılan olarak **sadece senin mesajların** kaydedilir.\n\nDiğer kullanıcıların mesajlarını da kaydetmek için açman gerekir.",
      tourB5: "Bu kanalda kaydedilen mesajları **.txt dosyası** olarak indirir.",
      tourB6: "**Geçmiş panelinde** mesajların yanındaki **★** ile favorilediğin mesajlar, **tüm kanallardan** burada toplanır.",
      tourB7: "Kayıtlı bir kullanıcıyı **nick yazarak** bulur ve mesajlarını gösterir.",
      tourB8: "Sütun chat'in **genişliğini**, **sağ/sol konumunu** ve tam ekranda **otomatik açılmasını** buradan ayarlarsın.",
      tourB9: "**Ayarlar → Dil:** eklentinin dilini buradan değiştirirsin.",
      tourB10: "**Ayarlar → Kısa rehber:** bu turu istediğin zaman **tekrar başlatabilirsin**.",
      tourB11: "Tam ekranda chat'in **nasıl görüneceğini** buradan seçersin.",
      tourB12: "**Sütun chat:** chat, videonun yanında bir sütun olarak açılır.",
      tourB13: "**Pop-up chat:** chat, videonun üstünde yüzen cam gibi bir pencerede açılır.",
      tourB17: "Pop-up chat'in **boyutunu**, **köşesini**, **saydamlığını** ve **bulanıklığını** buradan ayarlarsın. **Kilit** simgeleri boyutu ve konumu sabitler.",
      tourH4: "Diğer kullanıcıların mesajlarını kaydetmek depolamada daha fazla yer kaplar. Ancak yalnızca metin kaydedildiği için çok büyük bir alan tutmaz; çok kalabalık kanallarda zamanla artabilir.",
      fsWidth: "Chat genişliği",
      fsAuto: "Tam ekranda chati otomatik aç",
      fsSide: "Chat yeri",
      fsWDefault: "Varsayılan",
      fsWMax: "Maksimum",
      fsWWide: "Geniş",
      fsWNarrow: "Dar",
      fsRight: "Sağ",
      fsLeft: "Sol",
      back: "Geri",
      menuFind: 'Kayıtlı kullanıcı ara',
      nickPlaceholder: 'Nick yaz...',
      userSearchHint: 'Nick yazmaya başla, eşleşenler burada çıkar.',
      userSearchNone: 'Eşleşen kayıtlı kullanıcı yok.',
      exportedAt: 'Dışa aktarma: {date}',
      userLogTitle: '{name} — {slug} kanalı — {count}',
      channelLogTitle: '{slug} kanalı — {count}, {users} kullanıcı',
      menuToggle: "Bu kanalda KickChatFeatures'yi aç / kapat",
      alertOff: 'KickChatFeatures "{slug}" kanalında KAPATILDI (kayıt yapılmaz, panel açılmaz).',
      alertOn: 'KickChatFeatures "{slug}" kanalında AÇILDI.',
      reloadNote: 'Diğer açık Kick sekmelerinde geçerli olması için onları yenile.',
      menuAddSelf: 'Kendi hesabımı ekle (mesaj sınırı kalkar)',
      promptSelf: 'Eklenecek Kick kullanıcı adın (bu hesabın mesajlarına sınır uygulanmaz):',
      accountsList: 'Kendi hesapların: {list}',
      none: '(yok)',
      empty: '(boş)',
      menuShowSelf: 'Kendi hesap listesini göster / temizle',
      confirmClearSelf: 'Kendi hesapların: {list}\n\nListe temizlensin mi? (Üst çubuktan giriş yaptığın hesap yeniden otomatik eklenir.)',
      menuExport: 'Bu kanaldaki mesajları indir (.txt)',
      menuDebug: 'Hata ayıklama kaydını indir (JSON)',
      menuWipe: 'Bu kanalın tüm kayıtlarını sil',
      menuBackup: "Tüm verileri yedekle (.json)",
      menuRestore: "Yedekten yükle (.json)",
      backupDone: "Yedek indirildi ({n} kayıt). Dosyayı güvenli bir yerde sakla.",
      restoreAsk: "Yedekte {n} kayıt var. Bu scriptteki aynı kayıtların üzerine yazılacak. Devam edilsin mi?",
      restoreDone: "{n} kayıt yüklendi. Sayfa yenileniyor.",
      restoreBad: "Bu dosya geçerli bir KickChatFeatures yedeği değil.",
      backupTitle: "Yedekleme",
      backupWhy: "Kayıtların yalnızca bu tarayıcıda (Tampermonkey içinde) durur. Bilgisayarı değiştirirsen, format atarsan ya da tarayıcıyı sıfırlarsan silinir. Önceden yedek alıp saklarsan istediğin yerde geri yükleyebilirsin.",
      backupSub: "Tüm kayıtlarını, favorilerini ve ayarlarını bir .json dosyası olarak indirir.",
      restoreSub: "Aldığın yedek dosyasını seçersin, her şey geri gelir. Aynı kanallardaki kayıtların üzerine yazılır.",
      tourB14: "Kayıtların **sadece bu tarayıcıda** durur. Bilgisayarı değiştirirsen ya da format atarsan **kaybolur**.\n\n**Ayarlar → Yedekleme** penceresini açar.",
      tourB15: "Tüm kayıtlarını, favorilerini ve ayarlarını bir **.json dosyası** olarak indirir. Dosyayı **güvenli bir yerde** sakla (bulut, USB gibi).",
      tourB16: "Yeni bilgisayarda eklentiyi kurup bu düğmeyle **yedek dosyanı seç**: her şey geri gelir. Aynı kanallardaki kayıtların **üzerine yazılır**.",
      confirmWipe: '{slug} kanalının tüm kayıtlı mesajları silinsin mi?',
    },
    en: {
      transOn: "Translate messages in this channel",
      transCustom: "Translate to chosen language",
      transCustomNote: "By default, messages are translated into the extension's (panel) language. If this option is on, they are translated into one of the languages below.",
      transSkip: "Words not to translate",
      transSkipTip: "Type words you don't want translated, like streamer or game names, separated by commas. The channel name and common game terms (Valorant, CS2, LoL etc. agents, maps, weapons, slang) are protected automatically.",
      transSkipPh: "e.g. valorant, aspas",
      tourTr1: "Adds a **translation under messages in other languages** in this channel. On/off per channel. Also works in Kick's **Side Chat**.",
      tourTr2: "By default messages are translated into the **extension's language**. Tick this to pick **another language** below.",
      tourTr3: "Type **words you don't want translated** (streamer or game names), separated by commas. The channel name, @mentions and common terms from Valorant, CS2, LoL etc. are **protected automatically**.",
      tourTr4: "Pick which service translates: **Google** (default) or **DeepL** with your own key. The line below shows whether the **last translation worked**.",
      tourSUpd: "**Check for updates:** looks at the latest version on GitHub. If there is a new one, click the text to install it.",
      adBlock: "Ad Blocker (Experimental)",
      adNote: "Reload the page after turning it on.",
      adWorkers: "Hook: {w}",
      adHud: "Debug info",
      adHudOn: "Ad blocking: on",
      adHudOff: "Ad blocking: off",
      adHudAd: "AD",
      adLists: "lists with ads: {n}",
      adClean: "Ad Blocker: {s}",
      adOk: "Working",
      adNo: "Not working",
      adWait: "Waiting",
      updWait: "After installing, this page reloads when you come back to this tab",
      engStatOk: "Last translation: {e} ✓",
      engStatFall: "{e} failed, Google was used",
      engStatFail: "Translation failed",
      engStatNoKey: "No DeepL key, Google was used",
      engStatNoLang: "DeepL doesn't support this language, Google was used",
      menuSettings: "Settings",
      tourBSet: "**Settings:** update check, backup, language and restarting this tour live here.",
      tourAd: "**Ad Blocker:** switch it on or off here. The icon is green while it is on and red while it is off.",
      transEngine: "Translation engine",
      transEngineTip: "Google: default. DeepL: enter your own API key (free plan is enough); without a key or for unsupported languages Google is used. Messages are sent to the service you pick.",
      transKeyPh: "DeepL API key (…:fx)",
      updCheck: "Check for updates",
      updChecking: "Checking…",
      updLatest: "Up to date ✓",
      updNew: "New version v{v} — install",
      updFail: "Could not check",
      transNote: "A translation line is added under messages in other languages. The text to translate is sent to the translation service you pick.",
      transTarget: "Translate to",
      transNA: "Not available in this version",
      newsOpen: "Release notes",
      copy: 'Copy message',
      copied: 'Copied',
      favAdd: 'Add to favorites',
      favRemove: 'Remove from favorites',
      showChain: 'Show reply chain',
      msgOne: '{n} message',
      msgMany: '{n} messages',
      noMatch: 'No matching messages.',
      noUserMsgs: 'No saved messages from this user.',
      recordAll: "Record everyone's messages",
      noUserMsgsOff: "No saved messages from this user. \"Record everyone's messages\" is off.",
      exportUserTip: "Export this user's messages (.txt)",
      deleteUserTip: "Delete this user's saved messages",
      close: 'Close',
      confirmDelete: "Delete this user's saved messages?",
      del: 'Delete',
      cancel: 'Cancel',
      searchMsgs: 'Search messages...',
      jumpBottom: 'Jump to the latest message',
      chainTitle: 'Reply chain',
      chainMissing: "This message isn't saved; it was taken from the reply preview",
      favTitle: 'Favorites',
      favEmpty: "No favorite messages yet. Click the ★ next to a message in a user's history.",
      onThisChannel: 'On this channel:',
      switchOn: 'ON',
      switchOff: 'OFF',
      clickEnable: 'Click to turn on',
      clickDisable: 'Click to turn off',
      downloadChannel: 'Download messages from this channel',
      menuLang: 'Language',
      fsChatShow: "Show chat",
      fsColumn: "Column chat",
      fsPopup: "Pop-up chat",
      tabHistory: "Chat History",
      tabFullscreen: "Fullscreen Chat",
      tabTranslate: "Live Translation",
      fsMode: "Chat style",
      fsColSettings: "Column chat settings",
      popOpacity: "Background opacity",
      popBlur: "Blur (glass effect)",
      popReset: "Reset position and size",
      popSize: "Size",
      popSzS: "Small",
      popSzM: "Medium",
      popSzL: "Large",
      popPos: "Position",
      posBL: "Bottom left",
      posBR: "Bottom right",
      posTL: "Top left",
      posTR: "Top right",
      posCustom: "Custom",
      popLock: "Lock position",
      popLockSize: "Lock size",
      popHide: "Hide chat",
      fsPopSettings: "Pop-up chat settings",
      introHelp: "Quick guide",
      introNext: "Next",
      introStart: "Get started",
      introSkip: "Skip",
      introBack: "Back",
      tourT3: "Turn Chat History on/off",
      tourB0: "In Kick chat, **click a nick**: that person's saved messages open under Kick's card. Now a quick tour of the panel.",
      tourB1: "Everything opens from **this button**.\n\nWhile watching in fullscreen or theater mode, it's on the **player bar**.",
      tourB2: "Tabs: **Chat History**, **Fullscreen Chat** and **Live Translation** settings.",
      tourB3: "Turns saving chat history on or off for the channel you're on. While off, **nothing is saved**.",
      tourB4: "By default **only your own messages** are saved.\n\nTo save other users' messages too, you need to turn this on.",
      tourB5: "Downloads the messages saved in this channel as a **.txt file**.",
      tourB6: "Messages you favorite with the **★** next to them in the history panel are collected here, **from all channels**.",
      tourB7: "Finds a saved user by **typing a nick** and shows their messages.",
      tourB8: "Set the column chat's **width**, **side (right/left)** and **auto-open** in fullscreen here.",
      tourB9: "**Settings → Language:** change the extension's language here.",
      tourB10: "**Settings → Quick guide:** you can **restart this tour** any time.",
      tourB11: "Choose **how chat looks** in fullscreen here.",
      tourB12: "**Column chat:** chat opens as a column beside the video.",
      tourB13: "**Pop-up chat:** chat opens in a floating glass-like window over the video.",
      tourB17: "Set the pop-up chat's **size**, **corner**, **transparency** and **blur** here. The **lock** icons fix the size and position.",
      tourH4: "Saving other users' messages uses more storage. Since only text is saved it doesn't take up a huge amount, but it can add up over time in very busy channels.",
      fsWidth: "Chat width",
      fsAuto: "Open chat automatically in fullscreen",
      fsSide: "Chat position",
      fsWDefault: "Default",
      fsWMax: "Maximum",
      fsWWide: "Wide",
      fsWNarrow: "Narrow",
      fsRight: "Right",
      fsLeft: "Left",
      back: "Back",
      menuFind: 'Search saved users',
      nickPlaceholder: 'Type a nick...',
      userSearchHint: 'Start typing a nick; matches show up here.',
      userSearchNone: 'No matching saved users.',
      exportedAt: 'Exported: {date}',
      userLogTitle: '{name} — {slug} channel — {count}',
      channelLogTitle: '{slug} channel — {count}, {users} users',
      menuToggle: 'Turn KickChatFeatures on / off for this channel',
      alertOff: 'KickChatFeatures was TURNED OFF on "{slug}" (nothing is recorded, no panel opens).',
      alertOn: 'KickChatFeatures was TURNED ON on "{slug}".',
      reloadNote: 'Reload other open Kick tabs for this to apply there.',
      menuAddSelf: 'Add my own account (removes the message limit)',
      promptSelf: 'Your Kick username to add (its messages get no limit):',
      accountsList: 'Your accounts: {list}',
      none: '(none)',
      empty: '(empty)',
      menuShowSelf: 'Show / clear my account list',
      confirmClearSelf: 'Your accounts: {list}\n\nClear the list? (The account you are signed in with is added again automatically from the top bar.)',
      menuExport: 'Download messages from this channel (.txt)',
      menuDebug: 'Download debug log (JSON)',
      menuWipe: 'Delete all records of this channel',
      menuBackup: "Back up all data (.json)",
      menuRestore: "Restore from backup (.json)",
      backupDone: "Backup downloaded ({n} records). Keep the file somewhere safe.",
      restoreAsk: "The backup has {n} records. Matching records in this script will be overwritten. Continue?",
      restoreDone: "{n} records restored. Reloading the page.",
      restoreBad: "This file is not a valid KickChatFeatures backup.",
      backupTitle: "Backup",
      backupWhy: "Your records are stored only in this browser (inside Tampermonkey). If you switch computers, reformat, or reset the browser, they are lost. If you keep a backup, you can restore it anywhere.",
      backupSub: "Downloads all your records, favorites and settings as a .json file.",
      restoreSub: "Pick a backup file you saved and everything comes back. Records in the same channels are overwritten.",
      tourB14: "Your records live **only in this browser**. If you switch computers or reformat, they are **lost**.\n\n**Settings → Backup** opens the backup window.",
      tourB15: "Downloads all your records, favorites and settings as a **.json file**. Keep it **somewhere safe** (cloud, USB, etc.).",
      tourB16: "On a new computer, install the extension and **pick your backup file** with this button: everything comes back. Records in the same channels are **overwritten**.",
      confirmWipe: 'Delete all saved messages of {slug}?',
    },
    pt: {
      transOn: "Traduzir mensagens neste canal",
      transCustom: "Traduzir para idioma escolhido",
      transCustomNote: "Por padrão, as mensagens são traduzidas para o idioma da extensão (painel). Com esta opção ativada, são traduzidas para um dos idiomas abaixo.",
      transSkip: "Palavras a não traduzir",
      transSkipTip: "Escreva, separadas por vírgulas, as palavras que não devem ser traduzidas, como nomes de streamers ou jogos. O nome do canal e termos comuns de jogos (agentes, mapas, armas, gírias de Valorant, CS2, LoL etc.) são protegidos automaticamente.",
      transSkipPh: "ex.: valorant, aspas",
      tourTr1: "Adiciona uma **tradução abaixo das mensagens em outros idiomas** neste canal. Liga/desliga por canal. Funciona também no **Chat lateral** da Kick.",
      tourTr2: "Por padrão as mensagens são traduzidas para o **idioma da extensão**. Marcando isto, você escolhe **outro idioma** abaixo.",
      tourTr3: "Digite, separadas por vírgulas, as **palavras que não devem ser traduzidas** (nomes de streamers, jogos). O nome do canal, as @menções e termos comuns de Valorant, CS2, LoL etc. são **protegidos automaticamente**.",
      tourTr4: "Escolha qual serviço traduz: **Google** (padrão) ou **DeepL** com sua própria chave. A linha abaixo mostra se a **última tradução funcionou**.",
      tourSUpd: "**Verificar atualizações:** consulta a versão mais recente no GitHub. Se houver uma nova, clique no texto para instalar.",
      adBlock: "Bloqueador de Anúncios (Experimental)",
      adNote: "Recarregue a página após ativar.",
      adWorkers: "Gancho: {w}",
      adHud: "Informações de depuração",
      adHudOn: "Bloqueio de anúncios: ativo",
      adHudOff: "Bloqueio de anúncios: desativado",
      adHudAd: "ANÚNCIO",
      adLists: "listas com anúncios: {n}",
      adClean: "Bloqueador de Anúncios: {s}",
      adOk: "Funcionando",
      adNo: "Não funciona",
      adWait: "Aguardando",
      updWait: "Depois de instalar, esta página recarrega quando você voltar a esta aba",
      engStatOk: "Última tradução: {e} ✓",
      engStatFall: "{e} falhou, o Google foi usado",
      engStatFail: "Falha na tradução",
      engStatNoKey: "Sem chave do DeepL, o Google foi usado",
      engStatNoLang: "O DeepL não suporta este idioma, o Google foi usado",
      menuSettings: "Configurações",
      tourBSet: "**Configurações:** verificar atualizações, backup, idioma e reiniciar este guia ficam aqui.",
      tourAd: "**Bloqueador de Anúncios:** ative ou desative aqui. O ícone fica verde quando ativo e vermelho quando desativado.",
      transEngine: "Mecanismo de tradução",
      transEngineTip: "Google: padrão. DeepL: use sua própria chave de API (o plano gratuito basta); sem chave ou idioma não suportado, usa-se o Google. As mensagens são enviadas ao serviço escolhido.",
      transKeyPh: "Chave de API do DeepL (…:fx)",
      updCheck: "Verificar atualizações",
      updChecking: "Verificando…",
      updLatest: "Atualizado ✓",
      updNew: "Nova versão v{v} — instalar",
      updFail: "Não foi possível verificar",
      transNote: "Uma linha de tradução é adicionada abaixo das mensagens em outros idiomas. O texto a traduzir é enviado ao Google Tradutor.",
      transTarget: "Traduzir para",
      transNA: "Indisponível nesta versão",
      newsOpen: "Notas da versão",
      copy: "Copiar mensagem",
      copied: "Copiado",
      favAdd: "Adicionar aos favoritos",
      favRemove: "Remover dos favoritos",
      showChain: "Mostrar cadeia de respostas",
      msgOne: "{n} mensagem",
      msgMany: "{n} mensagens",
      noMatch: "Nenhuma mensagem correspondente.",
      noUserMsgs: "Nenhuma mensagem salva deste usuário.",
      recordAll: "Salvar as mensagens de todos",
      noUserMsgsOff: "Nenhuma mensagem salva deste usuário. \"Salvar as mensagens de todos\" está desativado.",
      exportUserTip: "Exportar as mensagens deste usuário (.txt)",
      deleteUserTip: "Excluir as mensagens salvas deste usuário",
      close: "Fechar",
      confirmDelete: "Excluir as mensagens salvas deste usuário?",
      del: "Excluir",
      cancel: "Cancelar",
      searchMsgs: "Pesquisar mensagens...",
      jumpBottom: "Ir para a mensagem mais recente",
      chainTitle: "Cadeia de respostas",
      chainMissing: "Esta mensagem não está salva; foi obtida da prévia da resposta",
      favTitle: "Favoritos",
      favEmpty: "Ainda não há mensagens favoritas. Clique na ★ ao lado de uma mensagem no histórico de um usuário.",
      onThisChannel: "Neste canal:",
      switchOn: "ATIVADO",
      switchOff: "DESATIVADO",
      clickEnable: "Clique para ativar",
      clickDisable: "Clique para desativar",
      downloadChannel: "Baixar as mensagens deste canal",
      menuLang: "Idioma",
      fsChatShow: "Mostrar chat",
      fsColumn: "Chat em coluna",
      fsPopup: "Chat pop-up",
      tabHistory: "Histórico do chat",
      tabFullscreen: "Chat em tela cheia",
      tabTranslate: "Tradução ao vivo",
      fsMode: "Estilo do chat",
      fsColSettings: "Configurações do chat em coluna",
      popOpacity: "Opacidade do fundo",
      popBlur: "Desfoque (efeito vidro)",
      popReset: "Redefinir posição e tamanho",
      popSize: "Tamanho",
      popSzS: "Pequeno",
      popSzM: "Médio",
      popSzL: "Grande",
      popPos: "Posição",
      posBL: "Inferior esquerdo",
      posBR: "Inferior direito",
      posTL: "Superior esquerdo",
      posTR: "Superior direito",
      posCustom: "Personalizada",
      popLock: "Bloquear posição",
      popLockSize: "Bloquear tamanho",
      popHide: "Ocultar chat",
      fsPopSettings: "Configurações do chat pop-up",
      introHelp: "Guia rápido",
      introNext: "Avançar",
      introStart: "Começar",
      introSkip: "Pular",
      introBack: "Voltar",
      tourT3: "Ligar/desligar Histórico do chat",
      tourB0: "No chat da Kick, **clique em um nick**: as mensagens salvas dessa pessoa abrem abaixo do cartão da Kick. Agora um tour rápido pelo painel.",
      tourB1: "Tudo abre por **este botão**.\n\nAo assistir em tela cheia ou modo cinema, ele fica na **barra do player**.",
      tourB2: "Abas: configurações de **Histórico do chat**, **Chat em tela cheia** e **Tradução ao vivo**.",
      tourB3: "Liga ou desliga o salvamento do histórico do chat no canal em que você está. Desligado, **nada é salvo**.",
      tourB4: "Por padrão, **só as suas mensagens** são salvas.\n\nPara salvar também as mensagens de outros usuários, você precisa ativar isto.",
      tourB5: "Baixa as mensagens salvas neste canal como **arquivo .txt**.",
      tourB6: "As mensagens que você favorita com a **★** ao lado delas no painel de histórico ficam aqui, **de todos os canais**.",
      tourB7: "Encontra um usuário salvo **digitando o nick** e mostra as mensagens dele.",
      tourB8: "Ajuste aqui a **largura**, o **lado (direita/esquerda)** e a **abertura automática** do chat em coluna em tela cheia.",
      tourB9: "**Configurações → Idioma:** mude o idioma da extensão aqui.",
      tourB10: "**Configurações → Guia rápido:** você pode **reiniciar este tour** a qualquer momento.",
      tourB11: "Escolha aqui **como o chat aparece** em tela cheia.",
      tourB12: "**Chat em coluna:** o chat abre como uma coluna ao lado do vídeo.",
      tourB13: "**Chat pop-up:** o chat abre em uma janela flutuante, tipo vidro, sobre o vídeo.",
      tourB17: "Ajuste aqui **tamanho**, **canto**, **transparência** e **desfoque** do chat pop-up. Os ícones de **cadeado** fixam tamanho e posição.",
      tourH4: "Salvar as mensagens de outros usuários usa mais armazenamento. Como só texto é salvo, não ocupa tanto espaço, mas pode crescer com o tempo em canais muito movimentados.",
      fsWidth: "Largura do chat",
      fsAuto: "Abrir o chat automaticamente em tela cheia",
      fsSide: "Posição do chat",
      fsWDefault: "Padrão",
      fsWMax: "Máximo",
      fsWWide: "Largo",
      fsWNarrow: "Estreito",
      fsRight: "Direita",
      fsLeft: "Esquerda",
      back: "Voltar",
      menuFind: "Pesquisar usuários salvos",
      nickPlaceholder: "Digite um nick...",
      userSearchHint: "Comece a digitar um nick; as correspondências aparecem aqui.",
      userSearchNone: "Nenhum usuário salvo correspondente.",
      exportedAt: "Exportado em: {date}",
      userLogTitle: "{name} — canal {slug} — {count}",
      channelLogTitle: "canal {slug} — {count}, {users} usuários",
      menuToggle: "Ativar / desativar o KickChatFeatures neste canal",
      alertOff: "O KickChatFeatures foi DESATIVADO em \"{slug}\" (nada é registrado, nenhum painel abre).",
      alertOn: "O KickChatFeatures foi ATIVADO em \"{slug}\".",
      reloadNote: "Recarregue as outras abas abertas do Kick para que isso valha nelas.",
      menuAddSelf: "Adicionar minha própria conta (remove o limite de mensagens)",
      promptSelf: "Seu nome de usuário do Kick a adicionar (as mensagens dele ficam sem limite):",
      accountsList: "Suas contas: {list}",
      none: "(nenhuma)",
      empty: "(vazio)",
      menuShowSelf: "Mostrar / limpar minha lista de contas",
      confirmClearSelf: "Suas contas: {list}\n\nLimpar a lista? (A conta com que você está logado é adicionada de novo automaticamente pela barra superior.)",
      menuExport: "Baixar as mensagens deste canal (.txt)",
      menuDebug: "Baixar o registro de depuração (JSON)",
      menuWipe: "Excluir todos os registros deste canal",
      menuBackup: "Fazer backup de todos os dados (.json)",
      menuRestore: "Restaurar do backup (.json)",
      backupDone: "Backup baixado ({n} registros). Guarde o arquivo em local seguro.",
      restoreAsk: "O backup tem {n} registros. Os registros correspondentes neste script serão sobrescritos. Continuar?",
      restoreDone: "{n} registros restaurados. Recarregando a página.",
      restoreBad: "Este arquivo não é um backup válido do KickChatFeatures.",
      backupTitle: "Backup",
      backupWhy: "Seus registros ficam apenas neste navegador (dentro do Tampermonkey). Se você trocar de computador, formatar ou redefinir o navegador, eles são perdidos. Se guardar um backup, poderá restaurá-lo em qualquer lugar.",
      backupSub: "Baixa todos os seus registros, favoritos e configurações como um arquivo .json.",
      restoreSub: "Escolha um arquivo de backup salvo e tudo volta. Os registros dos mesmos canais são sobrescritos.",
      tourB14: "Seus registros ficam **apenas neste navegador**. Se trocar de computador ou formatar, eles são **perdidos**.\n\n**Configurações → Backup** abre a janela de backup.",
      tourB15: "Baixa todos os seus registros, favoritos e configurações como um **arquivo .json**. Guarde-o em **local seguro** (nuvem, USB etc.).",
      tourB16: "No computador novo, instale a extensão e **escolha seu arquivo de backup** com este botão: tudo volta. Os registros dos mesmos canais são **sobrescritos**.",
      confirmWipe: "Excluir todas as mensagens salvas de {slug}?",
    },
    de: {
      transOn: "Nachrichten in diesem Kanal übersetzen",
      transCustom: "In gewählte Sprache übersetzen",
      transCustomNote: "Standardmäßig werden Nachrichten in die Sprache der Erweiterung (des Panels) übersetzt. Ist diese Option aktiv, wird in eine der Sprachen unten übersetzt.",
      transSkip: "Nicht zu übersetzende Wörter",
      transSkipTip: "Wörter, die nicht übersetzt werden sollen (z. B. Streamer- oder Spielnamen), durch Kommas getrennt eingeben. Kanalname und gängige Spielbegriffe (Agenten, Maps, Waffen, Slang aus Valorant, CS2, LoL usw.) werden automatisch geschützt.",
      transSkipPh: "z. B. valorant, aspas",
      tourTr1: "Fügt in diesem Kanal **unter Nachrichten in anderen Sprachen eine Übersetzung** ein. Pro Kanal ein-/ausschaltbar. Funktioniert auch im **Seitenchat** von Kick.",
      tourTr2: "Standardmäßig wird in die **Sprache der Erweiterung** übersetzt. Wenn du das anhakst, wählst du unten **eine andere Sprache**.",
      tourTr3: "Gib, durch Kommas getrennt, **Wörter ein, die nicht übersetzt werden sollen** (Streamer- oder Spielnamen). Kanalname, @Erwähnungen und gängige Begriffe aus Valorant, CS2, LoL usw. werden **automatisch geschützt**.",
      tourTr4: "Wähle, welcher Dienst übersetzt: **Google** (Standard) oder **DeepL** mit eigenem Schlüssel. Die Zeile darunter zeigt, ob die **letzte Übersetzung geklappt hat**.",
      tourSUpd: "**Nach Updates suchen:** prüft die neueste Version auf GitHub. Gibt es eine neue, klickst du auf den Text zum Installieren.",
      adBlock: "Werbeblocker (Experimentell)",
      adNote: "Seite nach dem Einschalten neu laden.",
      adWorkers: "Hook: {w}",
      adHud: "Debug-Infos",
      adHudOn: "Werbeblocker: an",
      adHudOff: "Werbeblocker: aus",
      adHudAd: "WERBUNG",
      adLists: "Listen mit Werbung: {n}",
      adClean: "Werbeblocker: {s}",
      adOk: "Funktioniert",
      adNo: "Funktioniert nicht",
      adWait: "Wartet",
      updWait: "Nach der Installation lädt diese Seite neu, sobald du zu diesem Tab zurückkehrst",
      engStatOk: "Letzte Übersetzung: {e} ✓",
      engStatFall: "{e} fehlgeschlagen, Google wurde genutzt",
      engStatFail: "Übersetzung fehlgeschlagen",
      engStatNoKey: "Kein DeepL-Schlüssel, Google wurde genutzt",
      engStatNoLang: "DeepL unterstützt diese Sprache nicht, Google wurde genutzt",
      menuSettings: "Einstellungen",
      tourBSet: "**Einstellungen:** Update-Prüfung, Sicherung, Sprache und Neustart dieser Tour findest du hier.",
      tourAd: "**Werbeblocker:** hier ein- und ausschalten. Das Symbol ist grün, solange er an ist, und rot, solange er aus ist.",
      transEngine: "Übersetzungsdienst",
      transEngineTip: "Google: Standard. DeepL: eigenen API-Schlüssel eingeben (kostenloser Tarif reicht); ohne Schlüssel oder bei nicht unterstützter Sprache wird Google genutzt. Nachrichten gehen an den gewählten Dienst.",
      transKeyPh: "DeepL-API-Schlüssel (…:fx)",
      updCheck: "Nach Updates suchen",
      updChecking: "Prüfe…",
      updLatest: "Aktuell ✓",
      updNew: "Neue Version v{v} — installieren",
      updFail: "Prüfung fehlgeschlagen",
      transNote: "Unter Nachrichten in anderen Sprachen wird eine Übersetzungszeile eingefügt. Der Text wird an Google Übersetzer gesendet.",
      transTarget: "Übersetzen nach",
      transNA: "In dieser Version nicht verfügbar",
      newsOpen: "Versionshinweise",
      copy: "Nachricht kopieren",
      copied: "Kopiert",
      favAdd: "Zu Favoriten hinzufügen",
      favRemove: "Aus Favoriten entfernen",
      showChain: "Antwortkette anzeigen",
      msgOne: "{n} Nachricht",
      msgMany: "{n} Nachrichten",
      noMatch: "Keine passenden Nachrichten.",
      noUserMsgs: "Keine gespeicherten Nachrichten von diesem Nutzer.",
      recordAll: "Nachrichten aller speichern",
      noUserMsgsOff: "Keine gespeicherten Nachrichten von diesem Nutzer. „Nachrichten aller speichern“ ist aus.",
      exportUserTip: "Nachrichten dieses Nutzers exportieren (.txt)",
      deleteUserTip: "Gespeicherte Nachrichten dieses Nutzers löschen",
      close: "Schließen",
      confirmDelete: "Gespeicherte Nachrichten dieses Nutzers löschen?",
      del: "Löschen",
      cancel: "Abbrechen",
      searchMsgs: "Nachrichten durchsuchen...",
      jumpBottom: "Zur neuesten Nachricht springen",
      chainTitle: "Antwortkette",
      chainMissing: "Diese Nachricht ist nicht gespeichert; sie stammt aus der Antwortvorschau",
      favTitle: "Favoriten",
      favEmpty: "Noch keine Favoriten. Klicke im Verlauf eines Nutzers auf das ★ neben einer Nachricht.",
      onThisChannel: "In diesem Kanal:",
      switchOn: "AN",
      switchOff: "AUS",
      clickEnable: "Zum Einschalten klicken",
      clickDisable: "Zum Ausschalten klicken",
      downloadChannel: "Nachrichten dieses Kanals herunterladen",
      menuLang: "Sprache",
      fsChatShow: "Chat anzeigen",
      fsColumn: "Spalten-Chat",
      fsPopup: "Pop-up-Chat",
      tabHistory: "Chat-Verlauf",
      tabFullscreen: "Vollbild-Chat",
      tabTranslate: "Live-Übersetzung",
      fsMode: "Chat-Stil",
      fsColSettings: "Spalten-Chat-Einstellungen",
      popOpacity: "Hintergrund-Deckkraft",
      popBlur: "Unschärfe (Glaseffekt)",
      popReset: "Position und Größe zurücksetzen",
      popSize: "Größe",
      popSzS: "Klein",
      popSzM: "Mittel",
      popSzL: "Groß",
      popPos: "Position",
      posBL: "Unten links",
      posBR: "Unten rechts",
      posTL: "Oben links",
      posTR: "Oben rechts",
      posCustom: "Benutzerdefiniert",
      popLock: "Position sperren",
      popLockSize: "Größe sperren",
      popHide: "Chat ausblenden",
      fsPopSettings: "Pop-up-Chat-Einstellungen",
      introHelp: "Kurzanleitung",
      introNext: "Weiter",
      introStart: "Los geht's",
      introSkip: "Überspringen",
      introBack: "Zurück",
      tourT3: "Chat-Verlauf ein-/ausschalten",
      tourB0: "Klicke im Kick-Chat **auf einen Nick**: Die gespeicherten Nachrichten der Person öffnen sich unter der Kick-Karte. Jetzt eine kurze Tour durch das Fenster.",
      tourB1: "Alles öffnet sich über **diese Schaltfläche**.\n\nBeim Schauen im Vollbild- oder Kinomodus befindet sie sich in der **Player-Leiste**.",
      tourB2: "Tabs: Einstellungen für **Chat-Verlauf**, **Vollbild-Chat** und **Live-Übersetzung**.",
      tourB3: "Schaltet das Speichern des Chat-Verlaufs in dem Kanal ein oder aus, in dem du bist. Solange es aus ist, wird **nichts gespeichert**.",
      tourB4: "Standardmäßig werden **nur deine eigenen Nachrichten** gespeichert.\n\nUm auch die Nachrichten anderer Nutzer zu speichern, musst du dies aktivieren.",
      tourB5: "Lädt die in diesem Kanal gespeicherten Nachrichten als **.txt-Datei** herunter.",
      tourB6: "Nachrichten, die du im Verlaufspanel mit dem **★** daneben als Favorit markierst, werden hier gesammelt, **aus allen Kanälen**.",
      tourB7: "Findet einen gespeicherten Nutzer, wenn du **den Nick eingibst**, und zeigt seine Nachrichten.",
      tourB8: "Stelle hier **Breite**, **Seite (rechts/links)** und **automatisches Öffnen** des Spalten-Chats im Vollbild ein.",
      tourB9: "**Einstellungen → Sprache:** Hier änderst du die Sprache der Erweiterung.",
      tourB10: "**Einstellungen → Kurzanleitung:** Du kannst diese Tour jederzeit **neu starten**.",
      tourB11: "Wähle hier, **wie der Chat** im Vollbild **aussieht**.",
      tourB12: "**Spalten-Chat:** Der Chat öffnet sich als Spalte neben dem Video.",
      tourB13: "**Pop-up-Chat:** Der Chat öffnet sich in einem schwebenden, glasartigen Fenster über dem Video.",
      tourB17: "Stelle hier **Größe**, **Ecke**, **Transparenz** und **Unschärfe** des Pop-up-Chats ein. Die **Schloss**-Symbole fixieren Größe und Position.",
      tourH4: "Das Speichern der Nachrichten anderer Nutzer braucht mehr Speicher. Da nur Text gespeichert wird, ist das nicht riesig, kann sich in sehr belebten Kanälen aber mit der Zeit summieren.",
      fsWidth: "Chat-Breite",
      fsAuto: "Chat im Vollbild automatisch öffnen",
      fsSide: "Chat-Position",
      fsWDefault: "Standard",
      fsWMax: "Maximal",
      fsWWide: "Breit",
      fsWNarrow: "Schmal",
      fsRight: "Rechts",
      fsLeft: "Links",
      back: "Zurück",
      menuFind: "Gespeicherte Nutzer suchen",
      nickPlaceholder: "Nick eingeben...",
      userSearchHint: "Beginne einen Nick zu tippen; Treffer erscheinen hier.",
      userSearchNone: "Kein passender gespeicherter Nutzer.",
      exportedAt: "Exportiert am: {date}",
      userLogTitle: "{name} — Kanal {slug} — {count}",
      channelLogTitle: "Kanal {slug} — {count}, {users} Nutzer",
      menuToggle: "KickChatFeatures in diesem Kanal ein- / ausschalten",
      alertOff: "KickChatFeatures wurde in \"{slug}\" AUSGESCHALTET (nichts wird aufgezeichnet, kein Panel öffnet sich).",
      alertOn: "KickChatFeatures wurde in \"{slug}\" EINGESCHALTET.",
      reloadNote: "Lade andere offene Kick-Tabs neu, damit es dort gilt.",
      menuAddSelf: "Eigenes Konto hinzufügen (hebt das Nachrichtenlimit auf)",
      promptSelf: "Dein Kick-Benutzername zum Hinzufügen (seine Nachrichten haben kein Limit):",
      accountsList: "Deine Konten: {list}",
      none: "(keine)",
      empty: "(leer)",
      menuShowSelf: "Meine Kontoliste anzeigen / leeren",
      confirmClearSelf: "Deine Konten: {list}\n\nListe leeren? (Das Konto, mit dem du angemeldet bist, wird automatisch aus der oberen Leiste wieder hinzugefügt.)",
      menuExport: "Nachrichten dieses Kanals herunterladen (.txt)",
      menuDebug: "Debug-Protokoll herunterladen (JSON)",
      menuWipe: "Alle Aufzeichnungen dieses Kanals löschen",
      menuBackup: "Alle Daten sichern (.json)",
      menuRestore: "Aus Sicherung wiederherstellen (.json)",
      backupDone: "Sicherung heruntergeladen ({n} Einträge). Bewahre die Datei sicher auf.",
      restoreAsk: "Die Sicherung enthält {n} Einträge. Passende Einträge in diesem Skript werden überschrieben. Fortfahren?",
      restoreDone: "{n} Einträge wiederhergestellt. Seite wird neu geladen.",
      restoreBad: "Diese Datei ist keine gültige KickChatFeatures-Sicherung.",
      backupTitle: "Sicherung",
      backupWhy: "Deine Einträge liegen nur in diesem Browser (im Tampermonkey). Wechselst du den Computer, formatierst oder setzt den Browser zurück, gehen sie verloren. Mit einer Sicherung kannst du sie überall wiederherstellen.",
      backupSub: "Lädt alle deine Einträge, Favoriten und Einstellungen als .json-Datei herunter.",
      restoreSub: "Wähle eine gespeicherte Sicherungsdatei, und alles kommt zurück. Einträge in denselben Kanälen werden überschrieben.",
      tourB14: "Deine Aufzeichnungen liegen **nur in diesem Browser**. Bei Computerwechsel oder Neuinstallation gehen sie **verloren**.\n\n**Einstellungen → Sicherung** öffnet das Sicherungsfenster.",
      tourB15: "Lädt alle deine Einträge, Favoriten und Einstellungen als **.json-Datei** herunter. Bewahre sie **sicher auf** (Cloud, USB usw.).",
      tourB16: "Installiere die Erweiterung auf dem neuen Computer und **wähle deine Sicherungsdatei** mit dieser Schaltfläche: Alles kommt zurück. Einträge in denselben Kanälen werden **überschrieben**.",
      confirmWipe: "Alle gespeicherten Nachrichten von {slug} löschen?",
    },
    fr: {
      transOn: "Traduire les messages sur cette chaîne",
      transCustom: "Traduire vers la langue choisie",
      transCustomNote: "Par défaut, les messages sont traduits dans la langue de l'extension (du panneau). Si cette option est activée, ils sont traduits dans l'une des langues ci-dessous.",
      transSkip: "Mots à ne pas traduire",
      transSkipTip: "Saisissez, séparés par des virgules, les mots à ne pas traduire, comme les noms de streamers ou de jeux. Le nom de la chaîne et les termes de jeu courants (agents, cartes, armes, argot de Valorant, CS2, LoL, etc.) sont protégés automatiquement.",
      transSkipPh: "ex. : valorant, aspas",
      tourTr1: "Ajoute une **traduction sous les messages en d'autres langues** sur cette chaîne. S'active/désactive par chaîne. Fonctionne aussi dans le **chat latéral** de Kick.",
      tourTr2: "Par défaut, les messages sont traduits dans la **langue de l'extension**. Cochez ceci pour choisir **une autre langue** ci-dessous.",
      tourTr3: "Saisissez, séparés par des virgules, les **mots à ne pas traduire** (noms de streamers, de jeux). Le nom de la chaîne, les @mentions et les termes courants de Valorant, CS2, LoL, etc. sont **protégés automatiquement**.",
      tourTr4: "Choisissez le service qui traduit : **Google** (par défaut) ou **DeepL** avec votre propre clé. La ligne en dessous indique si la **dernière traduction a fonctionné**.",
      tourSUpd: "**Vérifier les mises à jour :** consulte la dernière version sur GitHub. S'il y en a une nouvelle, cliquez sur le texte pour l'installer.",
      adBlock: "Bloqueur de Pubs (Expérimental)",
      adNote: "Rechargez la page après activation.",
      adWorkers: "Crochet : {w}",
      adHud: "Infos de débogage",
      adHudOn: "Blocage des pubs : activé",
      adHudOff: "Blocage des pubs : désactivé",
      adHudAd: "PUB",
      adLists: "listes avec pub : {n}",
      adClean: "Bloqueur de pubs : {s}",
      adOk: "Actif",
      adNo: "Inactif",
      adWait: "En attente",
      updWait: "Après l'installation, cette page se recharge quand vous revenez sur cet onglet",
      engStatOk: "Dernière traduction : {e} ✓",
      engStatFall: "{e} a échoué, Google a été utilisé",
      engStatFail: "Échec de la traduction",
      engStatNoKey: "Pas de clé DeepL, Google a été utilisé",
      engStatNoLang: "DeepL ne gère pas cette langue, Google a été utilisé",
      menuSettings: "Réglages",
      tourBSet: "**Réglages :** vérification des mises à jour, sauvegarde, langue et relance de cette visite sont ici.",
      tourAd: "**Bloqueur de pubs :** activez-le ou désactivez-le ici. L'icône est verte quand il est actif et rouge quand il est désactivé.",
      transEngine: "Moteur de traduction",
      transEngineTip: "Google : par défaut. DeepL : saisissez votre propre clé API (l'offre gratuite suffit) ; sans clé ou langue non prise en charge, Google est utilisé. Les messages sont envoyés au service choisi.",
      transKeyPh: "Clé API DeepL (…:fx)",
      updCheck: "Vérifier les mises à jour",
      updChecking: "Vérification…",
      updLatest: "À jour ✓",
      updNew: "Nouvelle version v{v} — installer",
      updFail: "Vérification impossible",
      transNote: "Une ligne de traduction est ajoutée sous les messages dans d'autres langues. Le texte à traduire est envoyé à Google Traduction.",
      transTarget: "Traduire en",
      transNA: "Indisponible dans cette version",
      newsOpen: "Notes de version",
      copy: "Copier le message",
      copied: "Copié",
      favAdd: "Ajouter aux favoris",
      favRemove: "Retirer des favoris",
      showChain: "Afficher la chaîne de réponses",
      msgOne: "{n} message",
      msgMany: "{n} messages",
      noMatch: "Aucun message correspondant.",
      noUserMsgs: "Aucun message enregistré de cet utilisateur.",
      recordAll: "Enregistrer les messages de tous",
      noUserMsgsOff: "Aucun message enregistré de cet utilisateur. « Enregistrer les messages de tous » est désactivé.",
      exportUserTip: "Exporter les messages de cet utilisateur (.txt)",
      deleteUserTip: "Supprimer les messages enregistrés de cet utilisateur",
      close: "Fermer",
      confirmDelete: "Supprimer les messages enregistrés de cet utilisateur ?",
      del: "Supprimer",
      cancel: "Annuler",
      searchMsgs: "Rechercher dans les messages...",
      jumpBottom: "Aller au dernier message",
      chainTitle: "Chaîne de réponses",
      chainMissing: "Ce message n'est pas enregistré ; il provient de l'aperçu de la réponse",
      favTitle: "Favoris",
      favEmpty: "Aucun message favori pour l'instant. Clique sur la ★ à côté d'un message dans l'historique d'un utilisateur.",
      onThisChannel: "Sur cette chaîne :",
      switchOn: "ACTIVÉ",
      switchOff: "DÉSACTIVÉ",
      clickEnable: "Clique pour activer",
      clickDisable: "Clique pour désactiver",
      downloadChannel: "Télécharger les messages de cette chaîne",
      menuLang: "Langue",
      fsChatShow: "Afficher le chat",
      fsColumn: "Chat en colonne",
      fsPopup: "Chat pop-up",
      tabHistory: "Historique du chat",
      tabFullscreen: "Chat plein écran",
      tabTranslate: "Traduction en direct",
      fsMode: "Style du chat",
      fsColSettings: "Paramètres du chat en colonne",
      popOpacity: "Opacité du fond",
      popBlur: "Flou (effet verre)",
      popReset: "Réinitialiser position et taille",
      popSize: "Taille",
      popSzS: "Petit",
      popSzM: "Moyen",
      popSzL: "Grand",
      popPos: "Position",
      posBL: "Bas gauche",
      posBR: "Bas droite",
      posTL: "Haut gauche",
      posTR: "Haut droite",
      posCustom: "Personnalisée",
      popLock: "Verrouiller la position",
      popLockSize: "Verrouiller la taille",
      popHide: "Masquer le chat",
      fsPopSettings: "Réglages du chat pop-up",
      introHelp: "Guide rapide",
      introNext: "Suivant",
      introStart: "Commencer",
      introSkip: "Passer",
      introBack: "Retour",
      tourT3: "Activer/désactiver l’historique du chat",
      tourB0: "Dans le chat Kick, **clique sur un pseudo** : ses messages enregistrés s’ouvrent sous la carte Kick. Voici un tour rapide de la fenêtre.",
      tourB1: "Tout s’ouvre depuis **ce bouton**.\n\nEn regardant en plein écran ou en mode cinéma, il se trouve dans la **barre du lecteur**.",
      tourB2: "Onglets : réglages de l'**historique du chat**, du **chat plein écran** et de la **traduction en direct**.",
      tourB3: "Active ou désactive l’enregistrement de l’historique du chat sur la chaîne où tu te trouves. Désactivé, **rien n’est enregistré**.",
      tourB4: "Par défaut, **seuls tes messages** sont enregistrés.\n\nPour enregistrer aussi ceux des autres utilisateurs, tu dois l’activer.",
      tourB5: "Télécharge les messages enregistrés sur cette chaîne en **fichier .txt**.",
      tourB6: "Les messages que tu mets en favori avec l’**★** à côté dans le panneau d’historique sont regroupés ici, **tous canaux confondus**.",
      tourB7: "Retrouve un utilisateur enregistré en **tapant son pseudo** et affiche ses messages.",
      tourB8: "Règle ici la **largeur**, le **côté (droite/gauche)** et l’**ouverture automatique** du chat en colonne en plein écran.",
      tourB9: "**Réglages → Langue** : changez ici la langue de l'extension.",
      tourB10: "**Réglages → Guide rapide** : vous pouvez **relancer cette visite** à tout moment.",
      tourB11: "Choisis ici **l’apparence du chat** en plein écran.",
      tourB12: "**Chat en colonne :** le chat s’ouvre en colonne à côté de la vidéo.",
      tourB13: "**Chat pop-up :** le chat s’ouvre dans une fenêtre flottante façon verre au-dessus de la vidéo.",
      tourB17: "Règle ici la **taille**, le **coin**, la **transparence** et le **flou** du chat pop-up. Les icônes de **cadenas** verrouillent la taille et la position.",
      tourH4: "Enregistrer les messages des autres utilisateurs utilise plus de stockage. Comme seul le texte est enregistré, cela reste modeste, mais cela peut s’accumuler avec le temps sur les chaînes très actives.",
      fsWidth: "Largeur du chat",
      fsAuto: "Ouvrir le chat automatiquement en plein écran",
      fsSide: "Position du chat",
      fsWDefault: "Par défaut",
      fsWMax: "Maximum",
      fsWWide: "Large",
      fsWNarrow: "Étroit",
      fsRight: "Droite",
      fsLeft: "Gauche",
      back: "Retour",
      menuFind: "Rechercher des utilisateurs enregistrés",
      nickPlaceholder: "Saisis un pseudo...",
      userSearchHint: "Commence à saisir un pseudo ; les correspondances s'affichent ici.",
      userSearchNone: "Aucun utilisateur enregistré correspondant.",
      exportedAt: "Exporté le : {date}",
      userLogTitle: "{name} — chaîne {slug} — {count}",
      channelLogTitle: "chaîne {slug} — {count}, {users} utilisateurs",
      menuToggle: "Activer / désactiver KickChatFeatures sur cette chaîne",
      alertOff: "KickChatFeatures a été DÉSACTIVÉ sur « {slug} » (rien n'est enregistré, aucun panneau ne s'ouvre).",
      alertOn: "KickChatFeatures a été ACTIVÉ sur « {slug} ».",
      reloadNote: "Recharge les autres onglets Kick ouverts pour que cela s'applique.",
      menuAddSelf: "Ajouter mon propre compte (supprime la limite de messages)",
      promptSelf: "Ton nom d'utilisateur Kick à ajouter (ses messages n'ont pas de limite) :",
      accountsList: "Tes comptes : {list}",
      none: "(aucun)",
      empty: "(vide)",
      menuShowSelf: "Afficher / vider ma liste de comptes",
      confirmClearSelf: "Tes comptes : {list}\n\nVider la liste ? (Le compte avec lequel tu es connecté est ajouté de nouveau automatiquement depuis la barre du haut.)",
      menuExport: "Télécharger les messages de cette chaîne (.txt)",
      menuDebug: "Télécharger le journal de débogage (JSON)",
      menuWipe: "Supprimer tous les enregistrements de cette chaîne",
      menuBackup: "Sauvegarder toutes les données (.json)",
      menuRestore: "Restaurer depuis une sauvegarde (.json)",
      backupDone: "Sauvegarde téléchargée ({n} entrées). Conserve le fichier en lieu sûr.",
      restoreAsk: "La sauvegarde contient {n} entrées. Les entrées correspondantes de ce script seront écrasées. Continuer ?",
      restoreDone: "{n} entrées restaurées. Rechargement de la page.",
      restoreBad: "Ce fichier n’est pas une sauvegarde KickChatFeatures valide.",
      backupTitle: "Sauvegarde",
      backupWhy: "Tes données sont stockées uniquement dans ce navigateur (dans Tampermonkey). Si tu changes d’ordinateur, formates ou réinitialises le navigateur, elles sont perdues. Avec une sauvegarde, tu peux les restaurer n’importe où.",
      backupSub: "Télécharge tous tes enregistrements, favoris et réglages dans un fichier .json.",
      restoreSub: "Choisis un fichier de sauvegarde et tout revient. Les entrées des mêmes chaînes sont écrasées.",
      tourB14: "Vos enregistrements restent **uniquement dans ce navigateur**. Si vous changez d'ordinateur ou le réinitialisez, ils sont **perdus**.\n\n**Réglages → Sauvegarde** ouvre la fenêtre de sauvegarde.",
      tourB15: "Télécharge tous tes enregistrements, favoris et réglages dans un **fichier .json**. Garde-le **en lieu sûr** (cloud, clé USB, etc.).",
      tourB16: "Sur le nouvel ordinateur, installe l’extension et **choisis ton fichier de sauvegarde** avec ce bouton : tout revient. Les entrées des mêmes chaînes sont **écrasées**.",
      confirmWipe: "Supprimer tous les messages enregistrés de {slug} ?",
    },
    it: {
      transOn: "Traduci i messaggi in questo canale",
      transCustom: "Traduci nella lingua scelta",
      transCustomNote: "Per impostazione predefinita, i messaggi vengono tradotti nella lingua dell'estensione (del pannello). Se questa opzione è attiva, vengono tradotti in una delle lingue qui sotto.",
      transSkip: "Parole da non tradurre",
      transSkipTip: "Scrivi, separate da virgole, le parole da non tradurre, come nomi di streamer o giochi. Il nome del canale e i termini di gioco comuni (agenti, mappe, armi, gergo di Valorant, CS2, LoL ecc.) sono protetti automaticamente.",
      transSkipPh: "es.: valorant, aspas",
      tourTr1: "Aggiunge una **traduzione sotto i messaggi in altre lingue** su questo canale. Si attiva/disattiva per canale. Funziona anche nella **chat laterale** di Kick.",
      tourTr2: "Di default i messaggi sono tradotti nella **lingua dell'estensione**. Spuntando questa opzione scegli **un'altra lingua** qui sotto.",
      tourTr3: "Scrivi, separate da virgole, le **parole da non tradurre** (nomi di streamer o giochi). Nome del canale, @menzioni e termini comuni di Valorant, CS2, LoL ecc. sono **protetti automaticamente**.",
      tourTr4: "Scegli quale servizio traduce: **Google** (predefinito) o **DeepL** con la tua chiave. La riga sotto mostra se l'**ultima traduzione ha funzionato**.",
      tourSUpd: "**Controlla aggiornamenti:** guarda l'ultima versione su GitHub. Se ce n'è una nuova, clicca sul testo per installarla.",
      adBlock: "Blocco Pubblicità (Sperimentale)",
      adNote: "Ricarica la pagina dopo l'attivazione.",
      adWorkers: "Hook: {w}",
      adHud: "Info di debug",
      adHudOn: "Blocco pubblicità: attivo",
      adHudOff: "Blocco pubblicità: disattivo",
      adHudAd: "PUBBLICITÀ",
      adLists: "liste con pubblicità: {n}",
      adClean: "Blocco pubblicità: {s}",
      adOk: "Funziona",
      adNo: "Non funziona",
      adWait: "In attesa",
      updWait: "Dopo l'installazione questa pagina si ricarica quando torni a questa scheda",
      engStatOk: "Ultima traduzione: {e} ✓",
      engStatFall: "{e} non ha funzionato, è stato usato Google",
      engStatFail: "Traduzione non riuscita",
      engStatNoKey: "Nessuna chiave DeepL, è stato usato Google",
      engStatNoLang: "DeepL non supporta questa lingua, è stato usato Google",
      menuSettings: "Impostazioni",
      tourBSet: "**Impostazioni:** controllo aggiornamenti, backup, lingua e riavvio di questo tour sono qui.",
      tourAd: "**Blocco pubblicità:** attivalo o disattivalo qui. L'icona è verde quando è attivo e rossa quando è disattivo.",
      transEngine: "Motore di traduzione",
      transEngineTip: "Google: predefinito. DeepL: inserisci la tua chiave API (il piano gratuito basta); senza chiave o con lingua non supportata si usa Google. I messaggi vengono inviati al servizio scelto.",
      transKeyPh: "Chiave API DeepL (…:fx)",
      updCheck: "Controlla aggiornamenti",
      updChecking: "Controllo…",
      updLatest: "Aggiornato ✓",
      updNew: "Nuova versione v{v} — installa",
      updFail: "Controllo non riuscito",
      transNote: "Sotto i messaggi in altre lingue viene aggiunta una riga di traduzione. Il testo da tradurre viene inviato a Google Traduttore.",
      transTarget: "Traduci in",
      transNA: "Non disponibile in questa versione",
      newsOpen: "Note di rilascio",
      copy: "Copia messaggio",
      copied: "Copiato",
      favAdd: "Aggiungi ai preferiti",
      favRemove: "Rimuovi dai preferiti",
      showChain: "Mostra la catena di risposte",
      msgOne: "{n} messaggio",
      msgMany: "{n} messaggi",
      noMatch: "Nessun messaggio corrispondente.",
      noUserMsgs: "Nessun messaggio salvato di questo utente.",
      recordAll: "Salva i messaggi di tutti",
      noUserMsgsOff: "Nessun messaggio salvato di questo utente. \"Salva i messaggi di tutti\" è disattivato.",
      exportUserTip: "Esporta i messaggi di questo utente (.txt)",
      deleteUserTip: "Elimina i messaggi salvati di questo utente",
      close: "Chiudi",
      confirmDelete: "Eliminare i messaggi salvati di questo utente?",
      del: "Elimina",
      cancel: "Annulla",
      searchMsgs: "Cerca nei messaggi...",
      jumpBottom: "Vai all'ultimo messaggio",
      chainTitle: "Catena di risposte",
      chainMissing: "Questo messaggio non è salvato; è stato preso dall'anteprima della risposta",
      favTitle: "Preferiti",
      favEmpty: "Ancora nessun messaggio preferito. Clicca sulla ★ accanto a un messaggio nella cronologia di un utente.",
      onThisChannel: "In questo canale:",
      switchOn: "ATTIVO",
      switchOff: "DISATTIVO",
      clickEnable: "Clicca per attivare",
      clickDisable: "Clicca per disattivare",
      downloadChannel: "Scarica i messaggi di questo canale",
      menuLang: "Lingua",
      fsChatShow: "Mostra chat",
      fsColumn: "Chat in colonna",
      fsPopup: "Chat pop-up",
      tabHistory: "Cronologia chat",
      tabFullscreen: "Chat a schermo intero",
      tabTranslate: "Traduzione in tempo reale",
      fsMode: "Stile della chat",
      fsColSettings: "Impostazioni chat in colonna",
      popOpacity: "Opacità dello sfondo",
      popBlur: "Sfocatura (effetto vetro)",
      popReset: "Reimposta posizione e dimensione",
      popSize: "Dimensione",
      popSzS: "Piccola",
      popSzM: "Media",
      popSzL: "Grande",
      popPos: "Posizione",
      posBL: "In basso a sinistra",
      posBR: "In basso a destra",
      posTL: "In alto a sinistra",
      posTR: "In alto a destra",
      posCustom: "Personalizzata",
      popLock: "Blocca posizione",
      popLockSize: "Blocca dimensione",
      popHide: "Nascondi chat",
      fsPopSettings: "Impostazioni chat pop-up",
      introHelp: "Guida rapida",
      introNext: "Avanti",
      introStart: "Inizia",
      introSkip: "Salta",
      introBack: "Indietro",
      tourT3: "Attiva/disattiva Cronologia chat",
      tourB0: "Nella chat di Kick, **clicca su un nick**: i messaggi salvati di quella persona si aprono sotto la scheda di Kick. Ora un breve giro della finestra.",
      tourB1: "Tutto si apre da **questo pulsante**.\n\nGuardando a schermo intero o in modalità cinema, si trova nella **barra del player**.",
      tourB2: "Schede: impostazioni di **Cronologia chat**, **Chat a schermo intero** e **Traduzione dal vivo**.",
      tourB3: "Attiva o disattiva il salvataggio della cronologia chat nel canale in cui ti trovi. Se è disattivato, **non viene salvato nulla**.",
      tourB4: "Di default vengono salvati **solo i tuoi messaggi**.\n\nPer salvare anche i messaggi degli altri utenti devi attivarlo.",
      tourB5: "Scarica i messaggi salvati in questo canale come **file .txt**.",
      tourB6: "I messaggi che aggiungi ai preferiti con la **★** accanto nel pannello della cronologia sono raccolti qui, **da tutti i canali**.",
      tourB7: "Trova un utente salvato **scrivendo il nick** e mostra i suoi messaggi.",
      tourB8: "Imposta qui **larghezza**, **lato (destra/sinistra)** e **apertura automatica** della chat a colonna a schermo intero.",
      tourB9: "**Impostazioni → Lingua:** cambia qui la lingua dell'estensione.",
      tourB10: "**Impostazioni → Guida rapida:** puoi **riavviare questo tour** quando vuoi.",
      tourB11: "Scegli qui **come appare la chat** a schermo intero.",
      tourB12: "**Chat a colonna:** la chat si apre come colonna accanto al video.",
      tourB13: "**Chat pop-up:** la chat si apre in una finestra mobile effetto vetro sopra il video.",
      tourB17: "Imposta qui **dimensione**, **angolo**, **trasparenza** e **sfocatura** della chat pop-up. Le icone del **lucchetto** bloccano dimensione e posizione.",
      tourH4: "Salvare i messaggi degli altri utenti usa più spazio. Poiché viene salvato solo testo, non è enorme, ma nei canali molto affollati può crescere nel tempo.",
      fsWidth: "Larghezza della chat",
      fsAuto: "Apri la chat automaticamente a schermo intero",
      fsSide: "Posizione della chat",
      fsWDefault: "Predefinita",
      fsWMax: "Massima",
      fsWWide: "Larga",
      fsWNarrow: "Stretta",
      fsRight: "Destra",
      fsLeft: "Sinistra",
      back: "Indietro",
      menuFind: "Cerca utenti salvati",
      nickPlaceholder: "Scrivi un nick...",
      userSearchHint: "Inizia a scrivere un nick; le corrispondenze compaiono qui.",
      userSearchNone: "Nessun utente salvato corrispondente.",
      exportedAt: "Esportato il: {date}",
      userLogTitle: "{name} — canale {slug} — {count}",
      channelLogTitle: "canale {slug} — {count}, {users} utenti",
      menuToggle: "Attiva / disattiva KickChatFeatures su questo canale",
      alertOff: "KickChatFeatures è stato DISATTIVATO su \"{slug}\" (nulla viene registrato, nessun pannello si apre).",
      alertOn: "KickChatFeatures è stato ATTIVATO su \"{slug}\".",
      reloadNote: "Ricarica le altre schede Kick aperte perché valga anche lì.",
      menuAddSelf: "Aggiungi il mio account (rimuove il limite di messaggi)",
      promptSelf: "Il tuo nome utente Kick da aggiungere (i suoi messaggi non hanno limite):",
      accountsList: "I tuoi account: {list}",
      none: "(nessuno)",
      empty: "(vuoto)",
      menuShowSelf: "Mostra / svuota la mia lista di account",
      confirmClearSelf: "I tuoi account: {list}\n\nSvuotare la lista? (L'account con cui hai effettuato l'accesso viene aggiunto di nuovo automaticamente dalla barra in alto.)",
      menuExport: "Scarica i messaggi di questo canale (.txt)",
      menuDebug: "Scarica il log di debug (JSON)",
      menuWipe: "Elimina tutti i dati di questo canale",
      menuBackup: "Esegui il backup di tutti i dati (.json)",
      menuRestore: "Ripristina da backup (.json)",
      backupDone: "Backup scaricato ({n} voci). Conserva il file in un posto sicuro.",
      restoreAsk: "Il backup contiene {n} voci. Le voci corrispondenti in questo script verranno sovrascritte. Continuare?",
      restoreDone: "{n} voci ripristinate. Ricarico la pagina.",
      restoreBad: "Questo file non è un backup valido di KickChatFeatures.",
      backupTitle: "Backup",
      backupWhy: "I tuoi dati sono salvati solo in questo browser (dentro Tampermonkey). Se cambi computer, formatti o reimposti il browser, vanno persi. Con un backup puoi ripristinarli ovunque.",
      backupSub: "Scarica tutti i tuoi dati, preferiti e impostazioni come file .json.",
      restoreSub: "Scegli un file di backup salvato e tutto torna. I dati degli stessi canali vengono sovrascritti.",
      tourB14: "I tuoi dati restano **solo in questo browser**. Se cambi computer o lo formatti, vengono **persi**.\n\n**Impostazioni → Backup** apre la finestra di backup.",
      tourB15: "Scarica tutti i tuoi dati, preferiti e impostazioni come **file .json**. Conservalo **in un posto sicuro** (cloud, USB, ecc.).",
      tourB16: "Sul nuovo computer installa l’estensione e **scegli il tuo file di backup** con questo pulsante: tutto torna. I dati degli stessi canali vengono **sovrascritti**.",
      confirmWipe: "Eliminare tutti i messaggi salvati di {slug}?",
    },
    ja: {
      transOn: "このチャンネルでメッセージを翻訳",
      transCustom: "選んだ言語に翻訳",
      transCustomNote: "既定では、メッセージは拡張機能（パネル）の言語に翻訳されます。このオプションをオンにすると、下の言語のいずれかに翻訳されます。",
      transSkip: "翻訳しない単語",
      transSkipTip: "配信者名やゲーム名など、翻訳したくない単語をカンマ区切りで入力してください。チャンネル名と一般的なゲーム用語(Valorant、CS2、LoLなどのエージェント・マップ・武器・スラング)は自動的に保護されます。",
      transSkipPh: "例: valorant, aspas",
      tourTr1: "このチャンネルで、**他の言語のメッセージの下に翻訳**を表示します。チャンネルごとにオン/オフできます。Kickの**サイドチャット**でも動作します。",
      tourTr2: "既定ではメッセージは**拡張機能の言語**に翻訳されます。これにチェックすると、下で**好きな言語**を選べます。",
      tourTr3: "配信者名やゲーム名など、**翻訳したくない単語**をカンマ区切りで入力します。チャンネル名、@メンション、Valorant・CS2・LoLなどの一般的な用語は**自動的に保護**されます。",
      tourTr4: "翻訳するサービスを選びます: **Google**(既定)または自分のキーを使う**DeepL**。下の行は**直近の翻訳が成功したか**を示します。",
      tourSUpd: "**アップデートを確認:** GitHubの最新バージョンを調べます。新しいものがあれば、テキストをクリックしてインストールします。",
      adBlock: "広告ブロッカー（実験的）",
      adNote: "オンにしたらページを再読み込みしてください。",
      adWorkers: "フック: {w}",
      adHud: "デバッグ情報",
      adHudOn: "広告ブロック：オン",
      adHudOff: "広告ブロック：オフ",
      adHudAd: "広告",
      adLists: "広告入りリスト: {n}",
      adClean: "広告ブロッカー: {s}",
      adOk: "動作中",
      adNo: "動作していません",
      adWait: "待機中",
      updWait: "インストール後、このタブに戻るとページが再読み込みされます",
      engStatOk: "直近の翻訳: {e} ✓",
      engStatFall: "{e} は失敗したため Google を使用しました",
      engStatFail: "翻訳できませんでした",
      engStatNoKey: "DeepL キーがないため Google を使用しました",
      engStatNoLang: "DeepL は この言語に未対応のため Google を使用しました",
      menuSettings: "設定",
      tourBSet: "**設定:** アップデート確認、バックアップ、言語、このツアーの再開はここにあります。",
      tourAd: "**広告ブロッカー:** ここでオン・オフを切り替えます。オンのときはアイコンが緑、オフのときは赤になります。",
      transEngine: "翻訳エンジン",
      transEngineTip: "Google: 既定。DeepL: 自分の API キーを入力(無料プランで十分)。キーがない場合や未対応の言語では Google を使います。メッセージは選んだサービスに送信されます。",
      transKeyPh: "DeepL APIキー (…:fx)",
      updCheck: "アップデートを確認",
      updChecking: "確認中…",
      updLatest: "最新です ✓",
      updNew: "新バージョン v{v} — インストール",
      updFail: "確認できませんでした",
      transNote: "他の言語のメッセージの下に翻訳が表示されます。翻訳するテキストはGoogle翻訳に送信されます。",
      transTarget: "翻訳先",
      transNA: "このバージョンでは利用できません",
      newsOpen: "リリースノート",
      copy: "メッセージをコピー",
      copied: "コピーしました",
      favAdd: "お気に入りに追加",
      favRemove: "お気に入りから削除",
      showChain: "返信チェーンを表示",
      msgOne: "{n}件のメッセージ",
      msgMany: "{n}件のメッセージ",
      noMatch: "一致するメッセージはありません。",
      noUserMsgs: "このユーザーの保存済みメッセージはありません。",
      recordAll: "全員のメッセージを保存",
      noUserMsgsOff: "このユーザーの保存済みメッセージはありません。「全員のメッセージを保存」がオフです。",
      exportUserTip: "このユーザーのメッセージを書き出す (.txt)",
      deleteUserTip: "このユーザーの保存済みメッセージを削除",
      close: "閉じる",
      confirmDelete: "このユーザーの保存済みメッセージを削除しますか？",
      del: "削除",
      cancel: "キャンセル",
      searchMsgs: "メッセージを検索...",
      jumpBottom: "最新のメッセージへ移動",
      chainTitle: "返信チェーン",
      chainMissing: "このメッセージは保存されていません。返信プレビューから取得しました",
      favTitle: "お気に入り",
      favEmpty: "お気に入りのメッセージはまだありません。ユーザーの履歴でメッセージの横にある★をクリックしてください。",
      onThisChannel: "このチャンネル：",
      switchOn: "オン",
      switchOff: "オフ",
      clickEnable: "クリックでオンにする",
      clickDisable: "クリックでオフにする",
      downloadChannel: "このチャンネルのメッセージをダウンロード",
      menuLang: "言語",
      fsChatShow: "チャットを表示",
      fsColumn: "カラムチャット",
      fsPopup: "ポップアップチャット",
      tabHistory: "チャット履歴",
      tabFullscreen: "全画面チャット",
      tabTranslate: "リアルタイム翻訳",
      fsMode: "チャットの形式",
      fsColSettings: "カラムチャットの設定",
      popOpacity: "背景の不透明度",
      popBlur: "ぼかし（ガラス効果）",
      popReset: "位置とサイズをリセット",
      popSize: "サイズ",
      popSzS: "小",
      popSzM: "中",
      popSzL: "大",
      popPos: "位置",
      posBL: "左下",
      posBR: "右下",
      posTL: "左上",
      posTR: "右上",
      posCustom: "カスタム",
      popLock: "位置をロック",
      popLockSize: "サイズをロック",
      popHide: "チャットを非表示",
      fsPopSettings: "ポップアップチャット設定",
      introHelp: "クイックガイド",
      introNext: "次へ",
      introStart: "始める",
      introSkip: "スキップ",
      introBack: "戻る",
      tourT3: "チャット履歴のオン／オフ",
      tourB0: "Kickのチャットで**ニックネームをクリック**すると、その人の保存済みメッセージがKickのカードの下に開きます。では、パネルを簡単にご案内します。",
      tourB1: "すべて**このボタン**から開きます。\n\n全画面またはシアターモードで視聴中は、**プレーヤーバー**にあります。",
      tourB2: "タブ: **チャット履歴**、**全画面チャット**、**リアルタイム翻訳**の設定です。",
      tourB3: "今いるチャンネルでチャット履歴の保存をオン／オフします。オフの間は**何も保存されません**。",
      tourB4: "デフォルトでは**自分のメッセージだけ**が保存されます。\n\n他のユーザーのメッセージも保存するには、オンにする必要があります。",
      tourB5: "このチャンネルで保存したメッセージを**.txtファイル**でダウンロードします。",
      tourB6: "履歴パネルでメッセージ横の**★**を押してお気に入りにしたものが、**全チャンネル分**ここに集まります。",
      tourB7: "**ニックネームを入力**して保存済みユーザーを探し、メッセージを表示します。",
      tourB8: "全画面での縦列チャットの**幅**、**位置（右／左）**、**自動で開くか**をここで設定します。",
      tourB9: "**設定 → 言語:** 拡張機能の言語をここで変更します。",
      tourB10: "**設定 → クイックガイド:** このツアーはいつでも**再開**できます。",
      tourB11: "全画面での**チャットの表示形式**をここで選びます。",
      tourB12: "**縦列チャット：**チャットが動画の横に縦列で開きます。",
      tourB13: "**ポップアップチャット：**チャットが動画の上に、ガラスのような浮かぶウィンドウで開きます。",
      tourB17: "ポップアップチャットの**サイズ**、**位置（隅）**、**透明度**、**ぼかし**をここで設定します。**鍵**アイコンでサイズと位置を固定できます。",
      tourH4: "他のユーザーのメッセージも保存すると、その分ストレージを使います。保存されるのはテキストだけなので大きな容量にはなりませんが、非常に活発なチャンネルでは時間とともに増えることがあります。",
      fsWidth: "チャットの幅",
      fsAuto: "全画面で自動的にチャットを開く",
      fsSide: "チャットの位置",
      fsWDefault: "デフォルト",
      fsWMax: "最大",
      fsWWide: "広い",
      fsWNarrow: "狭い",
      fsRight: "右",
      fsLeft: "左",
      back: "戻る",
      menuFind: "保存済みユーザーを検索",
      nickPlaceholder: "ニックネームを入力...",
      userSearchHint: "ニックネームを入力し始めると、一致するユーザーがここに表示されます。",
      userSearchNone: "一致する保存済みユーザーはいません。",
      exportedAt: "書き出し日時：{date}",
      userLogTitle: "{name} — {slug} チャンネル — {count}",
      channelLogTitle: "{slug} チャンネル — {count}、{users}人のユーザー",
      menuToggle: "このチャンネルでKickChatFeaturesをオン / オフ",
      alertOff: "KickChatFeaturesを「{slug}」でオフにしました（記録されず、パネルも開きません）。",
      alertOn: "KickChatFeaturesを「{slug}」でオンにしました。",
      reloadNote: "他に開いているKickのタブにも反映するには、再読み込みしてください。",
      menuAddSelf: "自分のアカウントを追加（メッセージ数の上限を解除）",
      promptSelf: "追加するKickのユーザー名（このアカウントのメッセージには上限がありません）：",
      accountsList: "あなたのアカウント：{list}",
      none: "（なし）",
      empty: "（空）",
      menuShowSelf: "自分のアカウント一覧を表示 / クリア",
      confirmClearSelf: "あなたのアカウント：{list}\n\n一覧をクリアしますか？（ログイン中のアカウントは上部バーから自動的に再追加されます。）",
      menuExport: "このチャンネルのメッセージをダウンロード (.txt)",
      menuDebug: "デバッグログをダウンロード (JSON)",
      menuWipe: "このチャンネルの記録をすべて削除",
      menuBackup: "すべてのデータをバックアップ（.json）",
      menuRestore: "バックアップから復元（.json）",
      backupDone: "バックアップをダウンロードしました（{n}件）。ファイルは安全な場所に保管してください。",
      restoreAsk: "バックアップには{n}件あります。このスクリプトの同じデータは上書きされます。続行しますか？",
      restoreDone: "{n}件を復元しました。ページを再読み込みします。",
      restoreBad: "このファイルは有効なKickChatFeaturesのバックアップではありません。",
      backupTitle: "バックアップ",
      backupWhy: "記録はこのブラウザ（Tampermonkey内）にだけ保存されます。パソコンを変えたり、初期化したり、ブラウザをリセットすると失われます。バックアップを取っておけば、どこでも復元できます。",
      backupSub: "すべての記録、お気に入り、設定を.jsonファイルとしてダウンロードします。",
      restoreSub: "保存しておいたバックアップファイルを選ぶと、すべて元に戻ります。同じチャンネルの記録は上書きされます。",
      tourB14: "記録は**このブラウザ内だけ**に保存されます。パソコンを替えたり初期化すると**失われます**。\n\n**設定 → バックアップ**でバックアップ画面が開きます。",
      tourB15: "すべての記録、お気に入り、設定を**.jsonファイル**としてダウンロードします。ファイルは**安全な場所**（クラウドやUSBなど）に保管してください。",
      tourB16: "新しいパソコンで拡張機能をインストールし、このボタンで**バックアップファイルを選ぶ**と、すべて元に戻ります。同じチャンネルの記録は**上書き**されます。",
      confirmWipe: "{slug} の保存済みメッセージをすべて削除しますか？",
    },
  };

  // Kayıtlı seçim varsa o; yoksa tarayıcı dilinden (desteklenmiyorsa İngilizce) otomatik belirlenir
  function detectLanguage() {
    const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    for (const l of list) {
      const code = String(l).toLowerCase().split('-')[0];
      if (own(LANGS, code)) return code;
    }
    return 'en';
  }
  let lang = detectLanguage();
  try {
    const saved = GM_getValue(LANG_KEY, '');
    if (own(LANGS, saved)) lang = saved;
  } catch (e) { /* yoksay */ }

  const tr = (key, vars) => {
    const str = (own(I18N[lang], key) ? I18N[lang][key] : I18N.tr[key]) || key;
    return vars ? str.replace(/\{(\w+)\}/g, (m, k) => (own(vars, k) ? vars[k] : m)) : str;
  };
  const msgCount = (n) => tr(n === 1 ? 'msgOne' : 'msgMany', { n });

  // data-i18n (metin), data-i18n-title (ipucu), data-i18n-ph (yer tutucu) işaretli öğeleri o anki dile çevirir
  function localize(root) {
    root.querySelectorAll('[data-i18n]').forEach((e) => { e.textContent = tr(e.dataset.i18n); });
    root.querySelectorAll('[data-i18n-title]').forEach((e) => { e.title = tr(e.dataset.i18nTitle); });
    root.querySelectorAll('[data-i18n-ph]').forEach((e) => { e.placeholder = tr(e.dataset.i18nPh); });
  }

  // =====================================================================
  // 4. DEPOLAMA
  // =====================================================================
  // slug -> { users: { nickLower: { name, color, msgs: [[zaman, mesaj, yanıtlanan, kickSaati], ...] } }, emotes: { ad: resimAdresi } }
  const storageKey = (slug) => STORAGE_PREFIX + slug;
  const cache = {};
  const dirtySlugs = new Set();
  const watchedSlugs = new Set();
  let saveTimer = null;

  // Başka bir sekme depolamayı değiştirirse (lider sekmenin kaydı, panelden silme) bu sekmenin belleği yenilenir
  function watchStorage(slug) {
    if (watchedSlugs.has(slug)) return;
    watchedSlugs.add(slug);
    try {
      GM_addValueChangeListener(storageKey(slug), (name, oldV, newV, remote) => {
        if (!remote || !newV || !newV.users) return;
        if (!newV.emotes) newV.emotes = {};
        cache[slug] = newV;
        refreshUI(slug);
      });
    } catch (e) { /* dinleyici yoksa sekmeler yine lider seçimiyle korunur */ }
  }

  function load(slug) {
    if (!cache[slug]) {
      watchStorage(slug);
      let data = null;
      try { data = GM_getValue(storageKey(slug), null); } catch (e) { /* yoksay */ }
      cache[slug] = data && data.users ? data : { users: {} };
      if (!cache[slug].emotes) cache[slug].emotes = {}; // emote adı -> resim adresi
      if (!Array.isArray(cache[slug].favs)) cache[slug].favs = []; // favori mesajlar
      cleanupOld(slug, cache[slug]);
    }
    return cache[slug];
  }

  // Eski sürümlerden kalan kayıtları bir kereliğine temizler:
  //  - Kick'in "Yan Sohbet" penceresinden alınanlar (saat etiketi ':' olanlar; saatleri yanlış)
  //  - Aynı kişinin aynı mesajının (aynı Kick saati) 10 saniye içinde art arda tekrar kaydedilmesi
  //    (satırlar yeniden numaralandığında oluşan çift kayıtlar)
  function cleanupOld(slug, data) {
    let changed = false;
    if (!data.cleanedSideChat) {
      data.cleanedSideChat = true;
      changed = true;
      Object.keys(data.users).forEach((k) => {
        const u = data.users[k];
        const kept = (u.msgs || []).filter((m) => m[3] !== ':');
        if (!kept.length) delete data.users[k];
        else if (kept.length !== u.msgs.length) u.msgs = kept;
      });
    }
    if (!data.cleanedRepeats) {
      data.cleanedRepeats = true;
      changed = true;
      Object.keys(data.users).forEach((k) => {
        const u = data.users[k];
        const out = [];
        (u.msgs || []).forEach((m) => {
          const prev = out[out.length - 1];
          const repeat = prev && prev[1] === m[1] && (prev[2] || '') === (m[2] || '') && prev[3] === m[3] && Math.abs(m[0] - prev[0]) <= 10000;
          if (!repeat) out.push(m);
        });
        if (out.length !== u.msgs.length) u.msgs = out;
      });
    }
    if (!data.cleanedDoubleText) {
      data.cleanedDoubleText = true;
      changed = true;
      Object.keys(data.users).forEach((k) => {
        (data.users[k].msgs || []).forEach((m) => {
          const t = String(m[1]);
          const half = t.slice(0, t.length / 2);
          // "X" + "X" biçiminde (ör. "sen seviom abi 💚sen seviom abi 💚"): yeterince uzun, boşluklu ve harf/rakam dışı bir karakterle bitiyorsa
          if (t.length % 2 === 0 && half.length >= 8 && half.indexOf(' ') >= 0 && t === half + half && /[^\p{L}\p{N}\s]$/u.test(half)) m[1] = half;
        });
      });
    }
    if (!data.cleanedDoubleText2) {
      data.cleanedDoubleText2 = true;
      changed = true;
      Object.keys(data.users).forEach((k) => {
        (data.users[k].msgs || []).forEach((m) => { m[1] = undoubleWithEmote(String(m[1]), data.emotes); });
      });
    }
    if (changed) scheduleSave(slug);
  }

  // 7TV çift okuma hatasından kalan, emote içeren çift kayıtları düzeltir (en az 3 kelimelik tekrarlar):
  //   "A E A" (orijinali "E A")  ->  "E A"
  //   "A A E" (orijinali "A E")  ->  "A E"      (E: bu kanalda bilinen bir emote adı)
  function undoubleWithEmote(text, emotes) {
    const w = text.split(' ');
    const n = w.length;
    if (n < 7 || n % 2 === 0) return text;
    const k = (n - 1) / 2;
    const first = w.slice(0, k).join(' ');
    if (own(emotes, w[k]) && first === w.slice(k + 1).join(' ')) return w[k] + ' ' + first;
    if (own(emotes, w[2 * k]) && first === w.slice(k, 2 * k).join(' ')) return first + ' ' + w[2 * k];
    return text;
  }

  function scheduleSave(slug) {
    dirtySlugs.add(slug);
    if (!saveTimer) saveTimer = setTimeout(flush, SAVE_DEBOUNCE_MS);
  }

  let restoring = false; // yedekten yükleme sırasında bellekteki eski veri üzerine yazılmasın

  let saveFails = 0;
  function flush() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    if (restoring) return;
    let failed = false;
    Array.from(dirtySlugs).forEach((slug) => {
      if (!cache[slug]) { dirtySlugs.delete(slug); return; }
      try { GM_setValue(storageKey(slug), cache[slug]); dirtySlugs.delete(slug); } catch (e) { failed = true; console.warn('[KickChatFeatures] kaydedilemedi', e); }
    });
    // Kaydedilemeyen kanallar listede kalır ve bir sonraki kayıtta yeniden denenir (art arda 5 başarısızlıktan sonra yeni mesaj gelene kadar beklenir)
    if (!failed) { saveFails = 0; return; }
    if (++saveFails < 5) saveTimer = setTimeout(flush, SAVE_DEBOUNCE_MS);
  }

  function pruneUsers(data) {
    const keys = Object.keys(data.users);
    if (keys.length <= MAX_USERS) return;
    const last = (k) => {
      const m = data.users[k].msgs;
      return m.length ? m[m.length - 1][0] : 0;
    };
    keys.sort((a, b) => last(a) - last(b));
    keys.slice(0, keys.length - MAX_USERS).forEach((k) => delete data.users[k]);
  }

  // Yeni (boş) kanal kaydında eski sürüm temizlikleri gerekmediği için bayrakları işaretli gelir
  const CLEANUP_FLAGS = ['cleanedSideChat', 'cleanedRepeats', 'cleanedDoubleText', 'cleanedDoubleText2'];

  // Kanaldaki tüm kullanıcı kayıtlarını siler (emote resimleri ve favoriler kalır)
  function wipeChannel(slug) {
    const old = load(slug);
    const fresh = { users: {}, emotes: old.emotes || {}, favs: old.favs || [] };
    CLEANUP_FLAGS.forEach((f) => { fresh[f] = true; });
    cache[slug] = fresh;
    scheduleSave(slug);
  }

  // =====================================================================
  // 5. SEKME LİDERLİĞİ
  // =====================================================================
  // Aynı kanal birden fazla sekmede açıksa sadece biri (lider) mesajları kaydeder. Diğerleri sadece paneli gösterir.
  // Böylece iki sekme birbirinin kaydını ezmez ve mesajlar ikiye katlanmaz.
  const tabId = Math.random().toString(36).slice(2) + Date.now().toString(36);
  let leader = false;
  let leaderSince = 0;   // son lider olma zamanı (devralma sonrası mükerrer kaydı önlemek için)
  let hbSlug = '';       // liderliğin en son hesaplandığı kanal

  function heartbeat() {
    try {
      trackPath();
      const slug = channelSlug();
      hbSlug = slug;
      let nowLeader = false;
      if (!isDisabled()) {
        const m = readMap(LEADER_KEY);
        const cur = own(m, slug) ? m[slug] : null;
        const now = Date.now();
        const vis = document.visibilityState === 'visible';
        const otherAlive = cur && cur.id !== tabId && now - cur.ts < LEADER_TTL_MS;
        const claim = !otherAlive || (vis && !cur.vis); // lider yok / ölmüş, ya da lider arka planda ben görünürüm
        if (claim || (cur && cur.id === tabId)) {
          m[slug] = { id: tabId, ts: now, vis };
          writeMap(LEADER_KEY, m);
          nowLeader = true;
        }
      }
      if (nowLeader && !leader) {
        leaderSince = Date.now();
        delete cache[slug]; // devralınca güncel kaydı depolamadan yeniden oku
        dbg('lider-oldum', { kanal: slug });
      } else if (!nowLeader && leader) {
        flush();
        dbg('liderlik-birakildi', { kanal: slug });
      }
      leader = nowLeader;
    } catch (e) { /* yoksay */ }
  }

  function releaseLeader() {
    try {
      if (!leader) return;
      const slug = channelSlug();
      const m = readMap(LEADER_KEY);
      if (own(m, slug) && m[slug].id === tabId) { delete m[slug]; writeMap(LEADER_KEY, m); }
    } catch (e) { /* yoksay */ }
  }

  // =====================================================================
  // 6. SATIR OKUYUCU (Kick DOM'u -> mesaj)
  // =====================================================================
  // Neyi gördüysek onu kaydederiz. Böylece 7TV'nin gizli bıraktığı emote adı, orijinal + kopya emote
  // gibi çift içerikler iki kez sayılmaz.
  function isHidden(el) {
    let cs;
    try { cs = getComputedStyle(el); } catch (e) { return false; }
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.visibility === 'collapse') return true;
    if (parseFloat(cs.opacity) === 0) return true;
    if (parseFloat(cs.fontSize) === 0 && el.tagName !== 'IMG' && !el.querySelector('img')) return true;
    // sr-only tarzı gizleme (1px'lik, taşan kısmı kesik kutu)
    if (cs.position === 'absolute' && cs.overflow === 'hidden' && parseFloat(cs.width) <= 1 && parseFloat(cs.height) <= 1) return true;
    return false;
  }

  function emoteSrc(img) {
    let src = img.getAttribute('src') || '';
    // 7TV'nin resimlerinde src yok, adres srcset içinde ("adres 1x, adres2 2x")
    if (!src) src = (img.getAttribute('srcset') || '').split(',')[0].trim().split(/\s+/)[0] || '';
    if (!src) src = img.getAttribute('data-fallback-image-url') || img.currentSrc || '';
    try {
      if (src && !src.startsWith('data:')) return new URL(src, location.href).href;
    } catch (e) { /* yoksay */ }
    return '';
  }

  // Görünen düğümleri { k: 't', v } (metin) ve { k: 'e', name, src, r, p } (emote) parçalarına döker.
  // r: 7TV'nin eklediği kopya resim mi, p: sağlayıcı ('7TV' | 'PLATFORM')
  function collect(node, out) {
    if (node.nodeType === 3) {
      if (node.nodeValue) out.push({ k: 't', v: node.nodeValue });
      return;
    }
    if (node.nodeType !== 1) return;
    if (node.hasAttribute('data-kch-tr')) return; // bizim eklediğimiz çeviri satırı mesajın parçası değil
    const tag = node.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || node instanceof SVGElement) return;
    if (node.classList.contains('seventv-emote-text') || isHidden(node)) return;
    if (tag === 'IMG') {
      let name = node.getAttribute('alt') || node.getAttribute('data-emote-name') || node.getAttribute('title') || '';
      if (!name) {
        const w = node.closest('[data-emote-name]');
        if (w) name = w.getAttribute('data-emote-name') || '';
      }
      out.push({
        k: 'e', name, src: emoteSrc(node),
        r: !!node.closest('.seventv-kick-emote-render'),
        p: node.getAttribute('data-provider') || '',
      });
      return;
    }
    // 7TV mesajı yeniden çizer: orijinal içerik (ham metin ve Kick'in kendi emote kutuları) yerinde kalır,
    // yanına aynı mesaj (emoji/emote resimli) bir "render" kopyası olarak eklenir. Orijinal içeriğin metin hali
    // kopyanın birebir aynısıysa orijinali atar, sadece kopyayı okuruz (yoksa mesaj iki kez okunur).
    const skipOriginal = node.hasAttribute('data-seventv-kick-emote-processed') && originalDuplicatedByRender(node);
    node.childNodes.forEach((c) => {
      if (skipOriginal && !isRenderCopy(c)) return;
      collect(c, out);
    });
  }

  const normText = (t) => t.replace(/\s+/g, ' ').trim();
  const isRenderCopy = (n) => n.nodeType === 1 && n.classList.contains('seventv-kick-emote-render');

  // Düğümün altındaki metin; resimler alt adlarıyla (emoji/emote adı) yazılır
  function plainWithAlt(n) {
    if (n.nodeType === 3) return n.nodeValue;
    if (n.nodeType !== 1) return '';
    if (n.tagName === 'IMG') return ' ' + (n.getAttribute('alt') || '') + ' ';
    let out = '';
    n.childNodes.forEach((c) => { out += plainWithAlt(c); });
    return out;
  }

  function originalDuplicatedByRender(node) {
    let orig = '';
    let render = '';
    let renderVisible = false; // kopya gizliyse orijinali atma (mesaj boş kalmasın)
    node.childNodes.forEach((c) => {
      if (isRenderCopy(c)) { render += plainWithAlt(c); if (!isHidden(c)) renderVisible = true; } else orig += plainWithAlt(c);
    });
    orig = normText(orig);
    return renderVisible && !!orig && !!render && orig === normText(render);
  }

  // 7TV, emote'un ham kelimesini (ör. "PETPET") mesajda bırakıp hemen ardına kendi resmini ekler:
  //   <span>PETPET<span class="seventv-kick-emote-render"><img alt="PETPET"></span></span>
  // Ham kelime ekranda görünmediği için (7TV gizliyor) ikisini birden saymamak için kelimeyi atarız.
  function stripRawWord(clean, name) {
    for (let i = clean.length - 1; i >= 0; i--) {
      const p = clean[i];
      if (p.k !== 't') return;
      const trimmed = p.v.replace(/\s+$/, '');
      if (!trimmed) continue; // sadece boşluk, bir öncekine bak
      const m = trimmed.match(/(?:^|\s)(\S+)$/);
      if (m && m[1] === name) p.v = trimmed.slice(0, trimmed.length - name.length);
      return;
    }
  }

  // Düğümlerin ekranda görünen metnini döndürür. Görülen emote'ları [ad, resimAdresi] olarak `emotes` dizisine ekler.
  function visibleText(nodes, emotes, plainBox) {
    const tokens = [];
    nodes.forEach((n) => collect(n, tokens));

    const clean = [];
    let lastSig = null; // son boşluk-olmayan parça
    for (const tk of tokens) {
      const blank = tk.k === 't' && !tk.v.trim();
      if (!blank) {
        if (tk.k === 'e' && tk.r) {
          // Orijinal Kick emote'u ile 7TV kopyası ikisi birden görünüyorsa kopyayı at
          if (lastSig && lastSig.k === 'e' && !lastSig.r && lastSig.name === tk.name) continue;
          // 7TV emote'unun metinde kalan ham kelimesini at, resim kalsın
          if (tk.name) stripRawWord(clean, tk.name);
        }
        lastSig = tk;
      }
      clean.push(tk);
    }

    let out = '';
    let plain = ''; // sadece yazı (emote adları hariç): çeviri için
    clean.forEach((tk) => {
      if (tk.k === 't') {
        out += tk.v;
        plain += tk.v;
      } else {
        out += ' ' + (tk.name || '[emote]') + ' ';
        plain += ' ';
        if (tk.name && tk.src) emotes.push([tk.name, tk.src]);
      }
    });
    if (plainBox) plainBox.text = plain.replace(/\s+/g, ' ').trim();
    return out.replace(/\s+/g, ' ').trim();
  }

  // Kick, yanıt mesajlarının üstüne ↩ simgeli bir buton koyar:
  //   <button><svg data-ds-icon="ArrowCurveLeft"> <span class="ml-1"><span>kişi</span>: <span>mesaj</span> isimli kullanıcıya yanıt veriyor</span></button>
  // Hover'da çıkan "Yanıtla" araç çubuğundaki butonun data-scope / aria-label'ı vardır, onu saymıyoruz.
  function readReply(row, emotes) {
    try {
      const rbtn = Array.prototype.find.call(row.querySelectorAll('button'), (b) =>
        !b.hasAttribute('data-scope') && !b.hasAttribute('aria-label') &&
        b.querySelector('svg[data-ds-icon="ArrowCurveLeft"]'));
      if (!rbtn) return '';
      const wrap = rbtn.querySelector('span.ml-1') || rbtn;
      const parts = wrap.querySelectorAll(':scope > span');
      if (parts.length >= 2) return visibleText([parts[0]], emotes) + ': ' + visibleText([parts[1]], emotes);
      return visibleText([wrap], emotes).replace(/\s*isimli kullanıcıya yanıt veriyor\s*$/i, '');
    } catch (e) {
      return '';
    }
  }

  // Bir sohbet satırını { name, color, text, reply, emotes, timeLabel } olarak okur (mesaj değilse null)
  function parseRow(row, forTrans) {
    const btn = row.querySelector(NICK_SEL);
    if (!btn) return null;

    const name = (btn.getAttribute('title') || btn.textContent || '').trim();
    if (!name) return null;

    // [saat + nick + ":"] kısmını saran kutu
    const prefix = btn.closest('div.max-w-full') || (btn.parentElement && btn.parentElement.parentElement);
    if (!prefix || !prefix.parentElement) return null;
    const block = prefix.parentElement;

    const rawTime = ((prefix.querySelector('span') || {}).textContent || '').trim();
    const timeLabel = /^\d{1,2}:\d{2}/.test(rawTime) ? rawTime : '';

    // Kick'in "Yan Sohbet" penceresindeki satırların saati yoktur. O mesajlar zaten kayıtlı, tekrar kaydetme.
    if (!timeLabel && row.closest('.z-popover') && !forTrans) return null;

    // Mesaj metni: nick satırından SONRA gelen, ekranda görünen her şey
    const emotes = [];
    const kids = Array.prototype.slice.call(block.childNodes);
    const pb = {};
    const text = visibleText(kids.slice(kids.indexOf(prefix) + 1), emotes, pb);
    if (!text) return null;

    const reply = readReply(row, emotes);

    return { name, color: btn.style.color || '', text, plain: pb.text || '', reply: reply.slice(0, 300), emotes, timeLabel };
  }

  // =====================================================================
  // 7. KAYITÇI (hangi mesaj yeni?)
  // =====================================================================
  // Kick'in sanal listesi satırları yeniden çizer ve yeniden numaralandırır (data-index kayar).
  // Bu yüzden bir mesajı data-index ile ya da DOM düğümüyle değil İÇERİĞİYLE tanırız:
  // kişi + Kick saati (dakika) + metin + yanıt. Her mutasyon grubundan sonra ekrandaki satırların
  // hepsi aynı anda taze okunur. Bir içerikten ekranda, daha önce kaydedilenden FAZLA satır varsa
  // sadece o fazlalık yeni mesaj sayılır (aynı kişinin art arda yazdığı aynı mesajlar da böylece korunur).
  const dirtyRows = new Set();      // son gruptan beri değişen satırlar
  const parsedRows = new WeakMap(); // satır -> { msg, K, seenAt } (değişmeyen satırlar yeniden okunmaz)
  const lastKey = new WeakMap();    // satır -> { K, name, label } (aynı satırın içeriği sonradan değişirse birleştirmek için)
  const recorded = new Map();       // K -> { n: kaydedilen sayı, entries: [...], t }
  let lastPrune = Date.now();

  // Sayfa/kanal ilk açıldığında Kick, sohbetin son mesajlarını yeniden çizer. Bu anı takip ederiz.
  let loadStart = Date.now();
  let lastPath = location.pathname;
  function trackPath() {
    if (location.pathname !== lastPath) { lastPath = location.pathname; loadStart = Date.now(); transRefresh(); transSweep(); refreshTransPane(); }
  }

  // "16:16" ya da "4:16 PM" -> günün dakikası (okunamazsa -1)
  function labelMinutes(label) {
    const m = /^(\d{1,2}):(\d{2})\s*([ap]m)?/i.exec(label || '');
    if (!m) return -1;
    let h = +m[1];
    const mi = +m[2];
    if (m[3]) h = (h % 12) + (/p/i.test(m[3]) ? 12 : 0);
    return h > 23 || mi > 59 ? -1 : h * 60 + mi;
  }

  function freshCtx() {
    const d = new Date();
    const s = new Date(loadStart);
    return { t: d.getTime(), now: d.getHours() * 60 + d.getMinutes(), start: s.getHours() * 60 + s.getMinutes() };
  }

  // Sadece "sayfaya girdikten sonra" atılan mesajlar kaydedilir:
  //  - Kick saati giriş dakikasından önceyse (açılışta ekrana basılan geçmiş sohbet) kaydedilmez
  //  - Kick saati şimdiden 2 dakikadan eskiyse (yeniden çizilen eski satır) kaydedilmez
  function isFresh(label, c, seenAt) {
    const lm = labelMinutes(label);
    if (lm < 0) return seenAt - loadStart >= LOAD_PHASE_MS;  // saat okunamadıysa: açılış evresinden sonra görüneni canlı say
    const age = (c.now - lm + 1440) % 1440;                  // mesaj kaç dakika önce atıldı (gece yarısı dahil)
    if (age > FRESH_MAX_AGE_MIN && age < 1440 - FRESH_MAX_AGE_MIN) return false; // çok eski (ileri tarafa 2 dk saat sapması toleransı)
    const beforeStart = (c.start - lm + 1440) % 1440;        // giriş dakikasından kaç dakika önce
    return !(beforeStart >= 1 && beforeStart <= 3);
  }

  // Görülen emote'ların resim adreslerini kaydet (panelde resim olarak gösterilir)
  function learnEmotes(slug, list) {
    if (!list.length) return;
    const data = load(slug);
    let added = false;
    list.forEach(([n, s]) => {
      if (!own(data.emotes, n) && Object.keys(data.emotes).length < MAX_EMOTES) {
        data.emotes[n] = s;
        added = true;
      }
    });
    if (added) {
      scheduleSave(slug);
      refreshUI(slug);
    }
  }

  // Son 5 kayıttan biri, 2 saniye içinde kaydedilmiş aynı metin/yanıt ise ve saat etiketleri tam 1 dakika farklıysa etiketi günceller (true döner)
  function kbEchoMerge(list, msg, now) {
    const lm = labelMinutes(msg.timeLabel);
    if (lm < 0) return false;
    for (let i = list.length - 1; i >= 0 && i >= list.length - 5; i--) {
      const m = list[i];
      if (now - m[0] > 2000) break;
      if (m[1] !== msg.text || (m[2] || '') !== (msg.reply || '') || m[3] === msg.timeLabel) continue;
      const om = labelMinutes(m[3]);
      if (om < 0) continue;
      const d = (lm - om + 1440) % 1440;
      if (d === 1 || d === 1439) { m[3] = msg.timeLabel; return true; }
    }
    return false;
  }

  // Yeni bir mesajı kullanıcının kayıtlarına ekler. Yenileme/devralma sonrası mükerrerse null döner.
  function recordMessage(slug, msg) {
    const lk = ukey(msg.name);
    if (!recordsEveryone(slug) && !isSelf(lk)) return null; // varsayılan: sadece kendi hesapların
    const data = load(slug);
    const existing = getUser(data, lk);
    if (existing && msg.color) existing.color = msg.color;

    // Sayfa yenilenince (ya da liderlik devralınınca), daha önce kaydedilmiş bir mesaj yeniden çizilirse tekrar ekleme
    if (existing && Date.now() - Math.max(loadStart, leaderSince) < LOAD_PHASE_MS) {
      const dup = existing.msgs.slice(-60).some((m) =>
        m[1] === msg.text && m[3] === msg.timeLabel && (m[2] || '') === (msg.reply || ''));
      if (dup) {
        dbg('yenileme-tekrari-atlandi', { nick: msg.name, label: msg.timeLabel, text: msg.text.slice(0, 60) });
        return null;
      }
    }

    // Aynı mesajın yerel eko satırı ile sunucu satırı art arda gelebilir ve Kick saatleri 1 dakika farklı olabilir: ikinci kez ekleme, saat etiketini güncelle
    if (existing && kbEchoMerge(existing.msgs, msg, Date.now())) {
      dbg('eko-tekrari-birlestirildi', { nick: msg.name, label: msg.timeLabel, text: msg.text.slice(0, 60) });
      scheduleSave(slug);
      refreshUI(slug, lk);
      return null;
    }

    const u = existing || (data.users[lk] = { name: msg.name, msgs: [] });
    u.name = msg.name;
    if (msg.color) u.color = msg.color;
    // Kayıt biçimi: [zaman, mesaj, yanıtlanan mesaj ('' ise düz mesaj), Kick'teki saat etiketi]
    const entry = [Date.now(), msg.text, msg.reply, msg.timeLabel];
    u.msgs.push(entry);
    const limit = msgLimitFor(lk);
    if (u.msgs.length > limit) u.msgs.splice(0, u.msgs.length - limit);
    pruneUsers(data);
    dbg('kaydet', { nick: msg.name, label: msg.timeLabel, text: msg.text.slice(0, 60), yanit: !!msg.reply });
    scheduleSave(slug);
    refreshUI(slug, lk);
    return entry;
  }

  // Ekrandaki satırları okur (değişmeyenler önbellekten) ve "girişten sonra atılmış" olanları eski -> yeni sıralı döndürür
  function readFreshRows(slug, c) {
    const items = [];
    document.querySelectorAll(ROW_SEL).forEach((row) => {
      let p = parsedRows.get(row);
      if (!p || dirtyRows.has(row)) {
        let msg = null;
        try { msg = parseRow(row); } catch (e) { dbg('okuma-hatasi', { hata: String((e && e.message) || e) }); }
        p = { msg, seenAt: c.t, K: msg ? [msg.name, msg.timeLabel, msg.text, msg.reply].join('\u0001') : '' };
        parsedRows.set(row, p);
        if (msg) learnEmotes(slug, msg.emotes);
      }
      if (p.msg && isFresh(p.msg.timeLabel, c, p.seenAt)) {
        const idx = parseInt(row.getAttribute('data-index'), 10);
        items.push({ row, msg: p.msg, K: p.K, idx: isNaN(idx) ? Infinity : idx });
      }
    });
    dirtyRows.clear();
    return items.sort((a, b) => a.idx - b.idx); // eşitlikte DOM sırası korunur
  }

  // Aynı satırın içeriği az önce değiştiyse (örn. yanıt bilgisi geç geldi) yeni kayıt açmak yerine eskisini günceller.
  // Güncellenen kaydı döndürür, uygun değilse null.
  function mergeChangedRow(slug, row, msg, domCount, c) {
    const prev = lastKey.get(row);
    if (!prev || prev.K === undefined || prev.name !== msg.name || prev.label !== msg.timeLabel || domCount.get(prev.K)) return null;
    const prec = recorded.get(prev.K);
    const old = prec && prec.entries[prec.entries.length - 1];
    if (!old || c.t - old[0] >= 20000) return null;
    old[1] = msg.text;
    old[2] = msg.reply;
    prec.entries.pop();
    prec.n = Math.max(0, prec.n - 1);
    dbg('birlestir', { nick: msg.name, label: msg.timeLabel, text: msg.text.slice(0, 60) });
    scheduleSave(slug);
    refreshUI(slug, ukey(msg.name));
    return old;
  }

  // Ekranda kaydedilenden fazla olan satırlar yeni mesajdır
  function recordNewRows(slug, items, domCount, c) {
    const occurrence = new Map();
    items.forEach(({ row, msg, K }) => {
      const n = (occurrence.get(K) || 0) + 1;
      occurrence.set(K, n);
      let rec = recorded.get(K);
      if (!rec) recorded.set(K, (rec = { n: 0, entries: [], t: c.t }));
      if (n > rec.n) {
        const prev = lastKey.get(row);
        const entry = (prev && prev.K !== K && mergeChangedRow(slug, row, msg, domCount, c)) || recordMessage(slug, msg);
        if (entry) rec.entries.push(entry);
        rec.n = n;
        rec.t = c.t;
      }
      lastKey.set(row, { K, name: msg.name, label: msg.timeLabel });
    });
  }

  // Eski anahtarları arada temizle (Kick saati dakika olduğu için 10 dakikadan eski içerik bir daha taze sayılmaz)
  function pruneRecorded(domCount, c) {
    if (c.t - lastPrune <= 60000) return;
    lastPrune = c.t;
    recorded.forEach((rec, K) => { if (c.t - rec.t > 600000 && !domCount.has(K)) recorded.delete(K); });
  }

  function reconcile() {
    try {
      trackPath();
      if (isDisabled()) { dirtyRows.clear(); return; }
      const slug = channelSlug();
      if (hbSlug !== slug) heartbeat();             // kanal değiştiyse liderliği hemen yeniden belirle
      if (!leader) { dirtyRows.clear(); return; }   // lider sekme değilsek kayıt yapma

      const c = freshCtx();
      const items = readFreshRows(slug, c);
      const domCount = new Map();                   // ekranda her içerikten kaç satır var
      items.forEach((it) => domCount.set(it.K, (domCount.get(it.K) || 0) + 1));
      recordNewRows(slug, items, domCount, c);
      pruneRecorded(domCount, c);
    } catch (e) {
      console.warn('[KickChatFeatures] kayıt hatası', e);
    }
  }

  // =====================================================================
  // ANLIK ÇEVİRİ (başka dildeki mesajların altına çeviri satırı)
  // =====================================================================
  // Mesajın yazı kısmı (emote adları, linkler, @etiketler hariç) Google Translate'in resmi olmayan ucuna gönderilir.
  // Yanıt mesajın dilini de söyler; mesaj zaten seçili dildeyse satır eklenmez. Varsayılan KAPALI (gizlilik).
  const TRANSCH_KEY = 'kch_trans_ch';   // kanal -> true (o kanalda çeviri açık)
  const TRANSTL_KEY = 'kch_transtl';    // { custom: panel dilinden ayrı dil seçilsin mi, lang: seçilen dil }
  const TRANS_CAN = typeof GM_xmlhttpRequest === 'function';  // eklenti sürümünde bu işlev yok: özellik kapalı kalır
  // Çevrilebilecek diller (Google kodu -> kendi adı)
  const TRANS_LANGS = {
    tr: 'Türkçe', en: 'English', pt: 'Português', de: 'Deutsch', fr: 'Français', it: 'Italiano', ja: '日本語',
    es: 'Español', ru: 'Русский', ar: 'العربية', ko: '한국어', 'zh-CN': '中文 (简体)', 'zh-TW': '中文 (繁體)', nl: 'Nederlands',
    pl: 'Polski', uk: 'Українська', id: 'Bahasa Indonesia', hi: 'हिन्दी', fa: 'فارسی', el: 'Ελληνικά', ro: 'Română',
    hu: 'Magyar', cs: 'Čeština', sv: 'Svenska', da: 'Dansk', fi: 'Suomi', no: 'Norsk', vi: 'Tiếng Việt', th: 'ไทย',
    he: 'עברית', az: 'Azərbaycanca', bg: 'Български', sr: 'Српски',
  };
  prefs.trans = readMap(TRANSCH_KEY);
  const normTransCfg = (v) => ({ custom: !!v.custom, lang: own(TRANS_LANGS, v.lang) ? v.lang : 'en', engine: v.engine === 'deepl' ? 'deepl' : 'google' });
  let transCfg = { custom: false, lang: 'en', engine: 'google' };
  try { const v = JSON.parse(GM_getValue(TRANSTL_KEY, '{}')); if (v && typeof v === 'object') transCfg = normTransCfg(v); } catch (e) { /* yoksay */ }
  const TRANSKEY_KEY = 'kch_transkey'; // DeepL anahtarı (yedeğe girmez)
  let transKey = '';
  try { transKey = String(GM_getValue(TRANSKEY_KEY, '') || '').trim(); } catch (e) { /* yoksay */ }
  function saveTransKey(v) {
    transKey = String(v || '').trim().slice(0, 100);
    try { GM_setValue(TRANSKEY_KEY, transKey); } catch (e) { /* yoksay */ }
    transCache.clear();
    transSweep();
  }
  // Çeviri hedefi: varsayılan panelin dili; "şu dile çevir" açıksa seçilen dil
  const transTarget = () => (transCfg.custom ? transCfg.lang : lang);
  const TRANSSKIP_KEY = 'kch_transskip'; // çevrilmeyecek kelimeler (virgülle ayrılmış metin)
  let transSkipRaw = '';
  try { transSkipRaw = String(GM_getValue(TRANSSKIP_KEY, '') || ''); } catch (e) { /* yoksay */ }
  function saveTransSkip(v) {
    transSkipRaw = String(v || '').slice(0, 500);
    try { GM_setValue(TRANSSKIP_KEY, transSkipRaw); } catch (e) { /* yoksay */ }
    transSweep();
    refreshTransPane();
  }
  // Korunacak kelimeler: kanal adı (otomatik) + kullanıcının listesi
  function transProtectedWords() {
    const set = new Map();
    const add = (w) => { w = String(w || '').trim(); if (w.length >= 2 && set.size < 60) set.set(w.toLowerCase(), w); };
    try {
      if (!noChannel()) {
        const slug = channelSlug();
        add(slug);
        add(slug.replace(/[_-]+/g, ' '));
      }
    } catch (e) { /* yoksay */ }
    transSkipRaw.split(/[,\n;]+/).forEach(add);
    return Array.from(set.values()).sort((a, b) => b.length - a.length);
  }
  const TRANS_BUILTIN = Array.from(new Set(`kaganb,kagaanb,kickchatfeatures,valorant,vct,riot games,riot,agent,agents,spike,spike rush,swiftplay,unrated,ascendant,immortal,radiant,radianite,rr,mmr,elo,
astra,breach,brimstone,chamber,clove,cypher,deadlock,fade,gekko,harbor,iso,jett,kay/o,kayo,killjoy,miks,neon,omen,phoenix,raze,reyna,sage,skye,sova,tejo,veto,viper,vyse,waylay,yoru,
abyss,ascent,haven,lotus,split,summit,sunset,bind,breeze,icebox,corrode,fracture,pearl,district,kasbah,piazza,drift,glitch,
vandal,phantom,operator,sheriff,spectre,bulldog,marshal,outlaw,odin,ares,bucky,
blade storm,tailwind,updraft,cloudburst,boom bot,blast pack,paint shells,showstopper,nanoswarm,poison cloud,toxic screen,snake bite,alarmbot,lockdown,trapwire,cyber cage,spycam,neural theft,barrier orb,slow orb,healing orb,recon dart,shock dart,hunter's fury,orbital strike,
gg,ggwp,gl,hf,glhf,wp,ez,nt,ns,afk,ult,ults,eco,anti-eco,force buy,half buy,full buy,pistol round,save round,rush,peek,wide peek,shoulder peek,jiggle peek,flick,headshot,one tap,onetap,spray,crosshair placement,clutch,ace,flank,lurk,lurker,entry,entry frag,igl,duelist,initiator,controller,sentinel,smoke,molly,nade,flashbang,plant,defuse,rotate,retake,execute,stack,bait,trade,wallbang,camper,tilt,tilted,smurf,elo boost,boost,boosted,carry,hardstuck,hard stuck,throw,thrower,inting,int,feed,feeder,griefer,ragequit,rage quit,ping,fps,tickrate,tick rate,aimbot,wallhack,wh,cheater,vac,shadowban,matchmaking,premade,solo q,soloq,duo q,scrim,scrims,qualifier,bo1,bo3,bo5,overtime,ot,tactical timeout,comp,ranked,deathmatch,tdm,buff,nerf,meta,esports,e-sports,moba,mmo,mmorpg,rpg,rts,pvp,pve,npc,dlc,lan,fps,
cs2,csgo,cs:go,counter-strike,counter strike,faceit,esea,premier,wingman,arms race,dust2,dust 2,mirage,inferno,nuke,ancient,anubis,vertigo,overpass,train,cache,cobblestone,italy,office,ak47,ak-47,m4a4,m4a1-s,m4a1s,awp,deagle,desert eagle,usp-s,glock,famas,galil,mp9,mac-10,p90,negev,ssg,scout,tec-9,five-seven,cz75,zeus,ct,global elite,supreme,legendary eagle,dmg,
league of legends,lol,summoner's rift,aram,jungler,adc,top lane,mid lane,bot lane,baron,nashor,herald,nexus,inhibitor,ignite,smite,gank,ganks,kda,penta,pentakill,quadra,first blood,
ahri,akali,ashe,aatrox,amumu,annie,caitlyn,camille,darius,diana,draven,ekko,elise,evelynn,ezreal,fiora,galio,garen,gwen,hecarim,irelia,jax,jayce,jhin,jinx,kaisa,katarina,kayle,kayn,kennen,khazix,leblanc,lee sin,leesin,leona,lucian,lulu,lux,malphite,morgana,nami,nasus,nautilus,nidalee,olaf,orianna,pantheon,pyke,qiyana,rakan,renekton,rengar,riven,samira,senna,seraphine,sett,shaco,shen,singed,sion,sivir,soraka,syndra,teemo,thresh,tristana,tryndamere,twisted fate,twitch,udyr,urgot,varus,vayne,veigar,viego,viktor,vladimir,volibear,warwick,xayah,xerath,yasuo,yone,yorick,yuumi,zac,zed,zeri,ziggs,zilean,zoe,zyra,blitzcrank,braum,corki,cassiopeia,fiddlesticks,gangplank,gragas,illaoi,janna,jarvan,karthus,kassadin,kled,lillia,lissandra,maokai,mordekaiser,naafiri,neeko,nilah,nocturne,nunu,ornn,poppy,quinn,rammus,rell,renata,rumble,ryze,sejuani,skarner,smolder,swain,sylas,taliyah,taric,tahm kench,trundle,velkoz,vex,wukong,
dota,dota 2,roshan,aegis,offlaner,hard support,tinker,invoker,pudge,antimage,anti-mage,sven,juggernaut,phantom assassin,shadow fiend,crystal maiden,lina,rubick,techies,meepo,storm spirit,ember spirit,faceless void,bkb,blink dagger,the international,
overwatch,ow2,tracer,widowmaker,genji,hanzo,reaper,mercy,lucio,zenyatta,d.va,dva,reinhardt,winston,zarya,roadhog,junkrat,sombra,mei,bastion,torbjorn,symmetra,pharah,moira,brigitte,baptiste,sigma,orisa,doomfist,wrecking ball,sojourn,kiriko,junker queen,ramattra,lifeweaver,illari,mauga,venture,juno,hazard,
apex,apex legends,wraith,bloodhound,pathfinder,octane,wattson,lifeline,bangalore,caustic,gibraltar,horizon,fuse,valkyrie,seer,mad maggie,newcastle,vantage,catalyst,ballistic,conduit,r99,r-301,peacekeeper,kraber,flatline,prowler,devotion,havoc,spitfire,
fortnite,battle royale,victory royale,tilted towers,pleasant park,zero build,box fight,v-bucks,vbucks,battle pass,chug jug,sweaty,
rainbow six,siege,r6,thermite,thatcher,sledge,jager,mozzie,zofia,dokkaebi,vigil,lesion,maestro,alibi,
rocket league,supersonic legend,grand champion,flip reset,ceiling shot,kickoff,rlcs,
pubg,chicken dinner,erangel,miramar,sanhok,vikendi,taego,karakin,m416,akm,kar98,awm,m24,mk14,sks,bluezone,blue zone,
minecraft,roblox,gta,gta v,gta 5,rust,tarkov,escape from tarkov,warzone,call of duty,cod,black ops,elden ring,steam,discord,twitch,ubisoft,blizzard`.split(/[,\n]+/).map((w) => w.trim().toLowerCase()).filter((w) => w.length >= 2)));
  let transReKey = '', transRe = null;
  const TRANS_TOK = /xq(\d+)x/gi;
  // Korunacak kelimeleri Google'ın değiştirmeyeceği yer tutucularla (Xq0X ...) değiştirir
  function transProtect(text) {
    const user = transProtectedWords();
    const found = [];
    const all = Array.from(new Set(user.map((w) => w.toLowerCase()).concat(TRANS_BUILTIN)));
    const key = all.join('|');
    if (key !== transReKey) {
      transReKey = key;
      const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ +/g, '\\s+');
      const byLen = all.sort((x, y) => y.length - x.length);
      const lng = byLen.filter((w) => w.length >= 6).map(esc);   // ek alabilir: valorantta
      const mid = byLen.filter((w) => w.length >= 4 && w.length < 6).map(esc);   // sadece ' ile ek
      const sht = byLen.filter((w) => w.length < 4).map(esc);    // ek yok
      const parts = ['@[\\p{L}\\p{N}_]+'];
      const noCon = "(?!['’](?:t|s|ll|re|ve|d|m)(?![\\p{L}]))";
      if (lng.length) parts.push('(?:' + lng.join('|') + ')' + noCon + "(?:['’]?\\p{L}{0,4})");
      if (mid.length) parts.push('(?:' + mid.join('|') + ')' + noCon + "(?:['’]\\p{L}{1,4})?");
      if (sht.length) parts.push('(?:' + sht.join('|') + ')');
      try { transRe = new RegExp('(?<![\\p{L}\\p{N}])(?:' + parts.join('|') + ')(?![\\p{L}\\p{N}])', 'giu'); } catch (e) { transRe = null; }
    }
    if (!transRe) return { text, found };
    const out = text.replace(transRe, (m) => { found.push(m); return 'Xq' + (found.length - 1) + 'X'; });
    return { text: out, found };
  }
  function transRestore(text, found) {
    return text.replace(TRANS_TOK, (m, i) => (found[+i] !== undefined ? found[+i] : '')).replace(/\s+/g, ' ').trim();
  }
  let transOn = false;   // bu kanalda açık mı
  function transRefresh() {
    let slug = '';
    try { slug = noChannel() ? '' : channelSlug(); } catch (e) { /* yoksay */ }
    transOn = TRANS_CAN && !!slug && own(prefs.trans, slug) && !!prefs.trans[slug];
  }
  transRefresh();
  const transCache = new Map();   // "dil|metin" -> { t: çeviri, s: kaynak dil }
  const transQueue = [];
  let transBusy = 0;
  let transSig = new WeakMap();   // satır -> en son işlendiği andaki metin (değişmediyse tekrar okumayız)
  const transRows = new Set();    // işlenecek satırlar (toplu, kısa gecikmeyle)
  let transTimer = 0;
  const isTransNode = (n) => n.nodeType === 1 && n.hasAttribute('data-kch-tr');
  function transSchedule(rows) {
    rows.forEach((r) => transRows.add(r));
    if (transTimer || !transRows.size) return;
    transTimer = setTimeout(() => {
      transTimer = 0;
      const list = Array.from(transRows);
      transRows.clear();
      list.forEach(translateRow);
    }, 150);
  }

  const transClean = (t) => t.replace(/https?:\/\/\S+/g, ' ').replace(/\s+/g, ' ').trim();
  const transWorth = (t) => (t.match(/\p{L}/gu) || []).length >= 3 && t[0] !== '!';
  const transNorm = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

  // ---- Çeviri motorları: Google (varsayılan), Microsoft Edge (anahtarsız), DeepL (kendi anahtarın). Biri başarısız olursa Google'a düşer.
  function gReq(opts, ok, fail) {
    try {
      GM_xmlhttpRequest(Object.assign({
        timeout: 8000,
        onerror: () => fail(),
        ontimeout: () => fail(),
        onload: (r) => { try { ok(r); } catch (e) { fail(); } },
      }, opts));
    } catch (e) { fail(); }
  }
  const engGoogle = (job, done) => gReq({
    method: 'GET',
    url: 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&dt=t&tl=' + job.tl + '&q=' + encodeURIComponent(job.text),
  }, (r) => {
    const j = JSON.parse(r.responseText);
    done({ t: (j[0] || []).map((x) => x[0]).join(''), s: String(j[2] || '') });
  }, () => done(null));

  const DEEPL_OK = ['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'fi', 'fr', 'hu', 'id', 'it', 'ja', 'ko', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sv', 'tr', 'uk', 'zh-CN', 'zh-TW'];
  const DEEPL_T = { en: 'EN-US', pt: 'PT-BR', 'zh-CN': 'ZH-HANS', 'zh-TW': 'ZH-HANT', no: 'NB' };
  const engDeepl = (job, done) => {
    if (!transKey) { job.why = 'nokey'; done(null); return; }
    if (DEEPL_OK.indexOf(job.tl) < 0) { job.why = 'nolang'; done(null); return; }
    const host = /:fx$/.test(transKey) ? 'api-free.deepl.com' : 'api.deepl.com';
    gReq({
      method: 'POST',
      url: 'https://' + host + '/v2/translate',
      headers: { Authorization: 'DeepL-Auth-Key ' + transKey, 'Content-Type': 'application/json' },
      data: JSON.stringify({ text: [job.text], target_lang: DEEPL_T[job.tl] || job.tl.toUpperCase() }),
    }, (r) => {
      const x = ((JSON.parse(r.responseText) || {}).translations || [])[0];
      done(x ? { t: x.text, s: String(x.detected_source_language || '').toLowerCase() } : null);
    }, () => done(null));
  };

  const TRANS_ENGN = { google: 'Google', deepl: 'DeepL' };
  let transStat = null; // son çevirinin durumu: { k: ok | fall | fail | nokey | nolang, e: motor }
  function updateEngStat() {
    if (!ctrlEl) return;
    const el = ctrlEl.querySelector('.kch-engstat');
    if (!el) return;
    if (!transStat) { el.textContent = ''; return; }
    const key = { ok: 'engStatOk', fall: 'engStatFall', fail: 'engStatFail', nokey: 'engStatNoKey', nolang: 'engStatNoLang' }[transStat.k];
    el.textContent = tr(key, { e: TRANS_ENGN[transStat.e] });
    el.style.color = transStat.k === 'ok' ? '#53fc18' : '#f5a623';
  }
  function setTransStat(k, e) { transStat = { k, e }; updateEngStat(); }
  function transRun(job, finish) {
    const eng = transCfg.engine;
    const viaGoogle = () => engGoogle(job, (r) => {
      if (eng === 'google') setTransStat(r && r.t ? 'ok' : 'fail', 'google');
      else setTransStat(r && r.t ? (job.why || 'fall') : 'fail', eng);
      finish(r);
    });
    const pick = (r) => { if (r && r.t) { setTransStat('ok', eng); finish(r); } else viaGoogle(); };
    if (eng === 'deepl') engDeepl(job, pick);
    else viaGoogle();
  }

  function transPump() {
    while (transBusy < 3 && transQueue.length) {
      const job = transQueue.shift();
      transBusy++;
      let done = false;
      const finish = (res) => { if (done) return; done = true; transBusy--; job.cb(res); transPump(); };
      try { transRun(job, finish); } catch (e) { finish(null); }
    }
  }

  function transFetch(text, cb) {
    const tl = transTarget();
    const key = transCfg.engine + '|' + tl + '|' + text;
    const hit = transCache.get(key);
    if (hit) { cb(hit); return; }
    if (transQueue.length > 40) transQueue.shift().cb(null); // kuyruk dolarsa en eskiyi bırak
    transQueue.push({ text, tl, cb: (res) => {
      if (res && res.t) {
        if (transCache.size > 800) transCache.delete(transCache.keys().next().value);
        transCache.set(key, res);
      }
      cb(res);
    } });
    transPump();
  }

  function rowBlock(row) {
    const btn = row.querySelector(NICK_SEL);
    if (!btn) return null;
    const prefix = btn.closest('div.max-w-full') || (btn.parentElement && btn.parentElement.parentElement);
    return prefix ? prefix.parentElement : null;
  }

  function translateRow(row) {
    try {
      if (!transOn || !row.isConnected) return;
      const sig0 = row.textContent;
      if (transSig.get(row) === sig0) return;   // satır değişmedi
      transSig.set(row, sig0);
      const msg = parseRow(row, true);
      const block = rowBlock(row);
      if (!msg || !block) return;
      const plain = transClean(msg.plain || '');
      const old = block.querySelector(':scope > [data-kch-tr]');
      const tgt = transTarget();
      const key = transCfg.engine + '|' + tgt + '|' + plain;
      const prot = transProtect(plain);
      if (!plain || !transWorth(prot.text.replace(TRANS_TOK, ' '))) { if (old) old.remove(); return; }
      if (old && old.getAttribute('data-kch-tr') === key) return;
      if (old) old.remove();
      transFetch(prot.text, (res0) => {
        try {
          const res = res0 && res0.t ? { t: transRestore(res0.t, prot.found), s: res0.s } : null;
          if (!transOn || !res || !res.t || !row.isConnected) return;
          if (res.s && res.s.toLowerCase().split('-')[0] === tgt.toLowerCase().split('-')[0]) return; // zaten hedef dilde
          if (transNorm(res.t) === transNorm(plain)) return;           // çeviri aynı
          // Kick listesi satırları yeniden kullanır: satır hâlâ aynı mesajı gösteriyor mu?
          const cur = parseRow(row, true);
          const b2 = rowBlock(row);
          if (!cur || !b2 || transClean(cur.plain || '') !== plain) return;
          const prev = b2.querySelector(':scope > [data-kch-tr]');
          if (prev) prev.remove();
          const el = document.createElement('div');
          el.setAttribute('data-kch-tr', key);
          el.appendChild(flagEl(tgt, 15, 10, 'margin:0 5px 1px 0;vertical-align:middle'));
          el.appendChild(document.createTextNode(res.t));
          // Sohbet en alttaysa satır uzayınca oradan kaymasın
          const sc = row.closest('#chatroom-messages');
          const atBottom = !!sc && sc.scrollHeight - sc.scrollTop - sc.clientHeight < 80;
          b2.appendChild(el);
          transSig.set(row, row.textContent);
          if (atBottom) sc.scrollTop = sc.scrollHeight;
        } catch (e) { /* yoksay */ }
      });
    } catch (e) { /* yoksay */ }
  }

  function transSweep() {
    transSig = new WeakMap();
    if (transOn) document.querySelectorAll(ROW_SEL).forEach(translateRow);
    else document.querySelectorAll('[data-kch-tr]').forEach((n) => n.remove());
  }

  function setTrans(on) {
    if (noChannel()) return;
    const slug = channelSlug();
    if (on && TRANS_CAN) prefs.trans[slug] = true; else delete prefs.trans[slug];
    writeMap(TRANSCH_KEY, prefs.trans);
    transRefresh();
    transSweep();
    refreshTransPane();
  }

  function saveTransCfg(patch) {
    if (patch.engine && patch.engine !== transCfg.engine) transCache.clear();
    transCfg = Object.assign({}, transCfg, patch);
    try { GM_setValue(TRANSTL_KEY, JSON.stringify(transCfg)); } catch (e) { /* yoksay */ }
    transSweep();
    refreshTransPane();
  }

  function refreshTransPane() {
    if (!ctrlEl) return;
    const sw = ctrlEl.querySelector('.kch-sw-trans');
    if (!sw) return;
    sw.classList.toggle('kch-off', !transOn);
    sw.setAttribute('aria-checked', transOn ? 'true' : 'false');
    sw.disabled = !TRANS_CAN || noChannel();
    sw.querySelector('b').textContent = tr(transOn ? 'switchOn' : 'switchOff');
    const sw2 = ctrlEl.querySelector('.kch-sw-tcustom');
    sw2.setAttribute('aria-checked', transCfg.custom ? 'true' : 'false');
    sw2.disabled = !TRANS_CAN;
    const wrap = ctrlEl.querySelector('.kch-tselwrap');
    wrap.style.display = transCfg.custom ? '' : 'none';
    const sbtn = wrap.querySelector('.kch-tselbtn');
    sbtn.textContent = '';
    sbtn.appendChild(flagEl(transCfg.lang));
    sbtn.appendChild(document.createTextNode(TRANS_LANGS[transCfg.lang] || transCfg.lang));
    const chev = document.createElement('span'); chev.className = 'kch-tchev'; chev.textContent = '▾';
    sbtn.appendChild(chev);
    wrap.querySelectorAll('.kch-tli').forEach((it) => it.classList.toggle('kch-cur', it.dataset.code === transCfg.lang));
    if (!transCfg.custom) wrap.querySelector('.kch-tlistbox').style.display = 'none';
    const q1 = ctrlEl.querySelector('.kch-qt-custom'), q2 = ctrlEl.querySelector('.kch-qt-skip');
    if (q1) q1.textContent = tr('transCustomNote');
    if (q2) q2.textContent = tr('transSkipTip');
    const tin = ctrlEl.querySelector('.kch-transin:not(.kch-deeplkey)');
    if (tin && document.activeElement !== tin) tin.value = transSkipRaw;
    const engNames = { google: 'Google', deepl: 'DeepL' };
    const ebtn = ctrlEl.querySelector('.kch-engbtn');
    ebtn.textContent = '';
    ebtn.appendChild(document.createTextNode(engNames[transCfg.engine]));
    updateEngStat();
    const echev = document.createElement('span'); echev.className = 'kch-tchev'; echev.textContent = '▾';
    ebtn.appendChild(echev);
    ctrlEl.querySelectorAll('.kch-englist .kch-tli').forEach((it) => it.classList.toggle('kch-cur', it.dataset.eng === transCfg.engine));
    const q3 = ctrlEl.querySelector('.kch-qt-eng');
    if (q3) q3.textContent = tr('transEngineTip');
    const dk = ctrlEl.querySelector('.kch-deeplkey');
    if (dk) { dk.style.display = transCfg.engine === 'deepl' ? '' : 'none'; if (document.activeElement !== dk) dk.value = transKey; }
    const tg = ctrlEl.querySelector('.kch-transtgt');
    if (tg) {
      tg.textContent = '';
      if (TRANS_CAN) {
        tg.appendChild(document.createTextNode(tr('transTarget') + ': '));
        tg.appendChild(flagEl(transTarget(), 16, 11, 'margin:0 6px 2px 0'));
        tg.appendChild(document.createTextNode(TRANS_LANGS[transTarget()] || LANGS[transTarget()] || transTarget()));
      } else tg.textContent = tr('transNA');
    }
  }

  function markRow(node) {
    if (!(node instanceof Element)) return;
    const r = node.closest(ROW_SEL);
    if (r) dirtyRows.add(r);
  }

  function markRowsIn(node) {
    if (!(node instanceof Element)) return;
    markRow(node);
    node.querySelectorAll(ROW_SEL).forEach((r) => dirtyRows.add(r));
  }

  function startObserver() {
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'childList' && (m.addedNodes.length || m.removedNodes.length) &&
          Array.prototype.every.call(m.addedNodes, isTransNode) && Array.prototype.every.call(m.removedNodes, isTransNode)) continue; // sadece çeviri satırı eklendi/silindi
        if (m.type === 'characterData' && m.target.parentElement && m.target.parentElement.closest('[data-kch-tr]')) continue;
        if (m.type === 'childList') {
          m.addedNodes.forEach(markRowsIn);
          markRow(m.target);
        } else if (m.type === 'characterData') {
          markRow(m.target.parentElement);
        }
      }
      if (dirtyRows.size) {
        const rows = transOn ? Array.from(dirtyRows) : null;
        reconcile();
        if (rows) transSchedule(rows);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  // =====================================================================
  // 8. ARAYÜZ TEMELİ (durum, stiller, ortak parçalar)
  // =====================================================================
  // Açık pencerelerin durumu
  let panel = null;       // kullanıcı geçmişi paneli
  let favEl = null;       // favoriler penceresi
  let langEl = null;      // dil seçim penceresi
  let ctrlTab = 'history'; // kontrol penceresinde açık sekme: history | fs
  let ctrlAnchorId = ''; // kontrol penceresini açan düğmenin id'si (alt pencerelerden geri dönmek için)
  let ctrlFollow = 0;
  let ctrlEl = null;      // kontrol penceresi (üst çubuk / oynatıcı düğmesine tıklayınca açılır)
  let userSel = -1;       // kontrol penceresindeki aramada Enter/Tab ile seçili sıra (-1: seçili yok)

  // Yanıt zinciri penceresi
  let chainEl = null;
  let chainSel = null;    // zinciri gösterilen kayıt (msgs dizisindeki eleman)
  let chainCtx = null;    // { slug, lk }
  let chainFav = false;   // zincir favoriler panelinden mi açıldı (konumu ona göre ayarlanır)
  let chainRaf = null;
  let chainTimer = null;

  // Panelin Kick'in kendi kartına bağlanması
  let cardEl = null;      // Kick'in kendi kullanıcı kartı (bulunursa)
  let findTimer = null;   // kartı arama zamanlayıcısı
  let followRaf = null;   // kartı takip eden animasyon döngüsü
  let lastCardClick = 0;  // Kick kartının içine en son ne zaman tıklandı

  let fsChangeAt = 0;     // son tam ekran değişikliği (Kick kartı bu sırada yeniden oluşabilir)
  let playerMode = false; // tam ekran / tiyatro modunda mıyız
  let fsChatHidden = false; // tam ekranda sütun chat şu an gizli mi (her girişte 'otomatik aç' ayarına göre başlar)
  let bakEl = null;       // yedekleme penceresi
  let adEl = null;        // reklam engelleyici penceresi
  let introEl = null;     // kısa rehber penceresi
  let introIdx = 0;       // rehberde açık adım
  let fsSetEl = null;     // tam ekran chat ayarları penceresi
  let fsChat = null;      // tam ekran sütun chat durumu: { unit, parent, next, container, ro, marked }

  const css = `
    .kch-adhud{position:fixed;z-index:2147483646;pointer-events:none;max-width:min(60vw,420px);padding:4px 8px;border-radius:6px;background:rgba(0,0,0,.38);color:rgba(255,255,255,.88);font:600 11px/1.35 system-ui,sans-serif;text-align:right;white-space:pre-line;text-shadow:0 1px 2px rgba(0,0,0,.8)}
    .kch-adhud.kch-hot{background:rgba(255,160,0,.5);color:#fff}
    .kch-root{position:fixed;z-index:2147483647;display:flex;flex-direction:column;max-width:calc(100vw - 16px);
      background:#18181b;color:#efeff1;border:1px solid #3a3a3d;border-radius:8px;box-shadow:0 8px 28px rgba(0,0,0,.6);
      font:13px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;overflow:hidden}
    #kch-panel{width:320px;max-height:320px}
    .kch-root .kch-jump{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);width:28px;height:28px;box-sizing:border-box;border-radius:50%;
      border:2px solid #53fc18;background:#000!important;color:#53fc18;display:none;align-items:center;justify-content:center;
      cursor:pointer;padding:0;box-shadow:0 0 0 3px rgba(0,0,0,.6),0 2px 10px rgba(0,0,0,.8)}
    .kch-root .kch-jump svg{position:absolute;left:50%;top:50%;margin:0;transform:translate(-50%,-50%)}
    .kch-root .kch-jump:hover{background:#53fc18!important;color:#000}
    #kch-chain{width:300px;max-height:340px}
    [data-kch-fs] > video{flex:1 1 0!important;min-width:0!important;width:auto!important}
    [data-kch-fs] > [data-kch-ovl],[data-kch-fs] > .absolute{right:var(--kch-chat-w,0px)!important}
    [data-kch-fs] > [data-kch-unit] #channel-chatroom{opacity:1!important;flex:none!important;width:var(--kch-fs-w,var(--chat-width,331px))!important}
    [data-kch-fs][data-kch-side="left"] > [data-kch-unit]{order:-1}
    [data-kch-fs][data-kch-side="left"] > [data-kch-ovl],[data-kch-fs][data-kch-side="left"] > .absolute{left:var(--kch-chat-w,0px)!important;right:0!important}
    [data-kch-fs][data-kch-side="left"] > .kch-fsopen{left:12px;right:auto;top:12px}
    [data-kch-fs][data-kch-side="left"] #channel-chatroom > div > .contents > div:first-child{flex-direction:row-reverse}
    [data-kch-fs][data-kch-side="left"] #channel-chatroom > div > .contents > div:first-child > button.ml-auto{margin-left:0!important;margin-right:auto!important}
    [data-kch-fs][data-kch-side="left"] #channel-chatroom svg[data-ds-icon="CollapseRight"]{transform:scaleX(-1)}
    [data-kch-fs="off"] > [data-kch-unit]{width:0!important;overflow:hidden;visibility:hidden;pointer-events:none;transition:width .25s ease,visibility 0s linear .25s}
    [data-kch-fs][data-kch-anim] > [data-kch-unit]{overflow:hidden}
    [data-kch-fs][data-kch-side="left"] > [data-kch-unit] [class*="right-[calc(100%+8px)]"]{left:calc(100% + 8px)!important;right:auto!important}
    .kch-fsopen{position:fixed;top:var(--kch-hudb,12px);right:12px;z-index:2147483000;width:36px;height:36px;box-sizing:border-box;border-radius:8px;
      border:1px solid #3a3a3d;background:rgba(24,24,27,.92);color:#efeff1;display:none;align-items:center;justify-content:center;cursor:pointer;padding:0}
    .kch-fsopen{transition:opacity .3s ease}
    [data-kch-fs] #user-identity,[data-kch-fs] [data-radix-popper-content-wrapper]{z-index:2147483000!important}
    [data-kch-fs] > [data-kch-unit] > *{transition:transform .25s ease}
    [data-kch-fs][data-kch-slide="right"] > [data-kch-unit] > *{transform:translateX(100%)}
    [data-kch-fs][data-kch-slide="left"] > [data-kch-unit] > *{transform:translateX(-100%)}
    [data-kch-fs][data-kch-notrans] > [data-kch-unit] > *{transition:none!important}
    [data-kch-fs][data-kch-slide] > .kch-fsopen{display:none!important}
    .kch-fsopen:hover{color:#53fc18;border-color:#53fc18}
    [data-kch-pop="off"] > .kch-fsopen{display:flex}
    [data-kch-pop].cursor-none > .kch-fsopen{opacity:0;pointer-events:none}
    [data-kch-pop] #user-identity,[data-kch-pop] [data-radix-popper-content-wrapper]{z-index:2147483000!important}
    [data-kch-pop] > [data-kch-popunit]{position:absolute!important;left:var(--kch-px,12px);top:var(--kch-py,40%);width:var(--kch-pw,350px)!important;height:var(--kch-ph,440px)!important;
      max-width:none!important;min-width:0!important;flex:none!important;box-sizing:border-box;padding-top:8px;z-index:100000;border-radius:18px;overflow:hidden;
      background:rgba(18,18,22,var(--kch-pa,.45));-webkit-backdrop-filter:blur(var(--kch-pb,14px)) saturate(1.5);backdrop-filter:blur(var(--kch-pb,14px)) saturate(1.5);
      border:1px solid rgba(255,255,255,.2);box-shadow:0 10px 40px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.25);
      transform:none;transition:opacity .22s ease,transform .22s ease,left .3s ease,top .3s ease,width .3s ease,height .3s ease,visibility 0s}
    [data-kch-pop] > [data-kch-popunit] div:not([role="dialog"]):not([role="dialog"] *):not([class*="calc(100%+8px)"]):not([class*="calc(100%+8px)"] *):not([id$="-panel"]):not([id$="-panel"] *):not([data-testid="pinned-message-modal"]):not([data-testid="pinned-message-modal"] *){background-color:transparent!important;background-image:none!important}
    [data-kch-pop] > [data-kch-popunit] #chat-expandable-panels-outlet *,[data-kch-pop] > [data-kch-popunit] [data-testid="pinned-message-modal"] *{text-shadow:none}
    [data-kch-pop] > [data-kch-popunit] #chatroom-messages{scrollbar-width:thin!important;scrollbar-color:rgba(255,255,255,.35) transparent!important}
    [data-kch-pop] > [data-kch-popunit] #chatroom-messages::-webkit-scrollbar{width:8px}
    [data-kch-pop] > [data-kch-popunit] #chatroom-messages::-webkit-scrollbar-track{background:transparent!important}
    [data-kch-pop] > [data-kch-popunit] #chatroom-messages::-webkit-scrollbar-thumb{background:rgba(255,255,255,.35)!important;border-radius:4px}
    [data-kch-pop] > [data-kch-popunit] [data-testid="pinned-message-modal"]{max-height:50vh;overflow-y:auto}
    [data-kch-pop] > [data-kch-popunit] [data-testid="pinned-message-content"]{-webkit-line-clamp:unset!important;line-clamp:unset!important;display:block!important;overflow:visible!important}
    [data-kch-pop].cursor-none > [data-kch-popunit]{top:var(--kch-pyi,var(--kch-py,40%))}
    [data-kch-pop] > [data-kch-popunit] #channel-chatroom{width:100%!important;height:100%!important;opacity:1!important;flex:1 1 auto!important;text-shadow:0 1px 3px rgba(0,0,0,.6)}
    [data-kch-pop] > [data-kch-popunit] #channel-chatroom > div > .contents > div:first-child{display:none!important}
    [data-kch-pop] > [data-kch-popunit] #channel-chatroom div:has(> button[aria-label="Expand leaderboard"]),
    [data-kch-pop] > [data-kch-popunit] #channel-chatroom div:has(> div > button[aria-label="Expand leaderboard"]){display:none!important}
    [data-kch-pop] > [data-kch-popunit] #chatroom-footer div:has(> div > [data-testid="channel-points-button"]),
    [data-kch-pop] > [data-kch-popunit] #chatroom-footer div:has(> div > #send-message-button){display:none!important}
    [data-kch-pop] > [data-kch-popunit] #channel-chatroom div.absolute.bottom-2{z-index:5}
    [data-kch-pop] > [data-kch-popunit] #chatroom-footer{position:absolute!important;left:0!important;right:auto!important;width:calc(100% - 14px)!important;max-width:calc(100% - 14px)!important;box-sizing:border-box!important;bottom:0;z-index:3;opacity:0;transition:opacity .18s ease}
    [data-kch-pop] > [data-kch-popunit] #chatroom-footer:hover,[data-kch-pop] > [data-kch-popunit] #chatroom-footer:focus-within{opacity:1;background:rgba(10,10,14,.55)!important;
      -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
    [data-kch-pop="off"] > [data-kch-popunit],[data-kch-pop="off"] > .kch-pophandle{opacity:0;visibility:hidden;pointer-events:none;transform:scale(.94);
      transition:opacity .22s ease,transform .22s ease,visibility 0s linear .22s}
    .kch-pophandle{display:none;position:absolute;left:var(--kch-px,12px);top:var(--kch-py,40%);width:var(--kch-pw,350px);height:12px;box-sizing:border-box;z-index:100001;
      align-items:center;justify-content:center;cursor:grab;touch-action:none;user-select:none;border-radius:18px 18px 0 0;background:rgba(255,255,255,.12);transition:left .3s ease,top .3s ease,width .3s ease,opacity .2s ease}
    .kch-pophandle::after{content:"";width:34px;height:3px;border-radius:2px;background:rgba(255,255,255,.65)}
    .kch-pophandle:hover{background:rgba(83,252,24,.25)}
    .kch-pophandle:active{cursor:grabbing}
    [data-kch-pop][data-kch-unlock] > .kch-pophandle{display:flex}
    [data-kch-pop].cursor-none > .kch-pophandle,[data-kch-pop].cursor-none > .kch-popresize{opacity:0;pointer-events:none}
    .kch-popresize{display:none;position:absolute;left:var(--kch-rx,0);top:var(--kch-ry,0);width:24px;height:24px;z-index:100001;align-items:center;justify-content:center;touch-action:none;
      border-radius:7px;background:rgba(255,255,255,.14);color:rgba(255,255,255,.85);transition:opacity .2s ease,left .3s ease,top .3s ease}
    .kch-popresize:hover{background:rgba(83,252,24,.3)}
    [data-kch-pop][data-kch-resize] > .kch-popresize{display:flex}
    [data-kch-pop="off"] > .kch-popresize,[data-kch-pop="off"] > .kch-popsb{display:none!important}
    .kch-popsb{position:absolute;left:calc(var(--kch-px,12px) + var(--kch-pw,380px) - 16px);top:calc(var(--kch-py,40%) + 16px);width:12px;height:calc(var(--kch-ph,450px) - 32px);
      z-index:100002;border-radius:6px;background:rgba(255,255,255,.07);cursor:pointer;touch-action:none;transition:left .3s ease,top .3s ease,height .3s ease,opacity .2s ease}
    .kch-popsb.kch-none{display:none}
    .kch-popsb > i{position:absolute;left:3px;right:3px;top:0;height:30px;border-radius:3px;background:rgba(255,255,255,.4);cursor:grab}
    .kch-popsb:hover > i{background:rgba(255,255,255,.65)}
    [data-kch-pop].cursor-none > .kch-popsb{top:calc(var(--kch-pyi,var(--kch-py,40%)) + 16px);opacity:0;pointer-events:none}
    [data-kch-noanim] > *,[data-kch-dragging] > *{transition:none!important}
    .kch-root .kch-fsrange{flex:1;min-width:80px;margin:0;accent-color:#53fc18;cursor:pointer}
    .kch-root .kch-fsrow.kch-locked{cursor:default}
    .kch-root .kch-fsrow.kch-locked:hover{border-color:#3a3a3d}
    .kch-root .kch-fsrow.kch-locked .kch-valbtn{color:#8a8a90;cursor:default}
    .kch-root .kch-fsrow > .kch-fsval{width:40px}
    .kch-root .kch-lockbtn{flex:none;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border-radius:6px;border:1px solid #3a3a3d;background:#18181b;color:#8a8a90;cursor:pointer}
    .kch-root .kch-lockbtn:hover{color:#efeff1;border-color:#53fc18}
    .kch-root .kch-lockbtn.kch-on{color:#53fc18;border-color:#53fc18}
    .kch-root .kch-fsrow .kch-vwrap{display:flex;align-items:center;gap:8px;flex:none}
    .kch-root .kch-fsval{width:38px;text-align:right;color:#53fc18;font-weight:700;font-size:12px;flex:none}
    [data-kch-fs].cursor-none > .kch-fsopen{opacity:0;pointer-events:none}
    [data-kch-fs="off"] > .kch-fsopen{display:flex}
    [data-kch-fs] > [data-kch-unit]{flex:none;height:100%;position:relative;z-index:100000;width:var(--kch-fs-w,var(--chat-width,331px));transition:width .25s ease,visibility 0s}
    .kch-root .kch-head{display:flex;align-items:center;gap:8px;padding:8px 10px;background:#232326;border-bottom:1px solid #3a3a3d;user-select:none}
    #kch-panel .kch-head{cursor:move}
    #kch-panel.kch-docked .kch-head{cursor:default}
    .kch-root .kch-logo{width:18px;height:18px;border-radius:4px;flex:none;object-fit:cover}
    .kch-root .kch-title{font-weight:700;color:#53fc18;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .kch-root .kch-hshield.kch-on{color:#53fc18}
    .kch-root .kch-hshield.kch-bad{color:#ff5a5f}
    .kch-root#kch-adwin .kch-title{white-space:normal;line-height:1.2}
    .kch-root .kch-ver{color:#8a8a90;font-size:11px;flex:none;white-space:nowrap}
    .kch-root .kch-title.kch-plain{color:#efeff1}
    .kch-root .kch-count{color:#adadb8;font-size:12px}
    .kch-root button{background:none;border:0;color:#adadb8;cursor:pointer;font-size:14px;padding:2px 6px;border-radius:4px;display:inline-flex;align-items:center;justify-content:center}
    .kch-root button:hover{background:#3a3a3d;color:#fff}
    .kch-root button svg{display:block}
    .kch-root .kch-del:hover{color:#ff6b6b}
    .kch-root .kch-confirm{display:none;align-items:center;gap:6px;padding:6px 10px;background:#2a1d1d;border-bottom:1px solid #4a2a2a;font-size:12px}
    .kch-root .kch-confirm span{flex:1}
    .kch-root .kch-confirm button{font-size:12px;padding:3px 9px;border:1px solid #4a4a50}
    .kch-root .kch-confirm .kch-yes{color:#ff6b6b;border-color:#ff6b6b}
    .kch-root .kch-search{margin:8px 10px 4px;padding:5px 8px;background:#0e0e10;border:1px solid #3a3a3d;border-radius:4px;color:#efeff1;outline:none}
    .kch-root .kch-search:focus{border-color:#53fc18}
    .kch-root .kch-list,.kch-root .kch-clist{overflow-y:auto;padding:4px 10px 10px;flex:1;min-height:0;position:relative}
    .kch-root .kch-msg{position:relative;padding:4px 44px 4px 0;border-bottom:1px solid transparent;word-break:break-word}
    .kch-root .kch-star,.kch-root .kch-copy{position:absolute;top:3px;padding:2px;color:#8b8b95;opacity:0}
    .kch-root .kch-star{right:0}
    .kch-root .kch-copy{right:22px}
    .kch-root .kch-msg:hover .kch-star,.kch-root .kch-star.kch-on,
    .kch-root .kch-msg:hover .kch-copy,.kch-root .kch-fav:hover .kch-copy,.kch-root .kch-copy.kch-done{opacity:1}
    @media (hover:none){.kch-root .kch-star,.kch-root .kch-copy{opacity:.6}}
    .kch-root .kch-star:hover{color:#f5c518}
    .kch-root .kch-copy:hover{color:#efeff1}
    .kch-root .kch-fav .kch-copy{top:5px}
    .kch-root .kch-link{color:#53a8ff;text-decoration:underline;word-break:break-all}
    .kch-root .kch-link:hover{color:#8cc4ff}
    #kch-favs{width:min(540px,calc(100vw - 16px));max-height:360px}
    .kch-root .kch-fbody{display:flex;flex:1;min-height:0}
    .kch-root .kch-fchans{width:150px;flex:none;overflow-y:auto;border-right:1px solid #2e2e32;padding:6px 6px 8px}
    .kch-root .kch-fbody.kch-nochan .kch-fchans{display:none}
    .kch-root .kch-fchan{display:flex;flex-direction:column;align-items:flex-start;gap:1px;width:100%;padding:6px 8px;margin-bottom:3px;border:0;border-radius:6px;background:transparent;color:#efeff1;font-size:13px;text-align:left;cursor:pointer}
    .kch-root .kch-fchan:hover{background:#2a2a2e}
    .kch-root .kch-fchan.kch-cur{background:#232326;box-shadow:inset 2px 0 0 #53fc18}
    .kch-root .kch-fchan b{font-weight:600;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .kch-root .kch-fchan small{font-size:11px;color:#adadb8}
    .kch-root .kch-fbody .kch-list{flex:1;min-width:0}
    #kch-langs{width:220px}
    #kch-fsset{width:340px}
    #kch-backup{width:300px}
    @keyframes kch-dim-in{from{opacity:0}to{opacity:1}}
    #kch-news{width:460px;height:min(620px,calc(100vh - 32px))}
    .kch-root .kch-newsbody{flex:1;min-height:0;overflow-y:auto;padding:6px 18px 14px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.25) transparent}
    .kch-root .kch-newsbody h4{margin:16px 0 8px;font-size:15px;font-weight:700;color:#fff;display:flex;align-items:center;gap:8px}
    .kch-root .kch-newsbody h4 i{font-style:normal;font-size:10px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;color:#0b0e0f;background:#53fc18;border-radius:4px;padding:1px 6px}
    .kch-root .kch-news-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;font-size:12.5px;line-height:1.5;color:#dcdce0}
    .kch-root .kch-news-list li{position:relative;padding-left:16px}
    .kch-root .kch-news-list li::before{content:"";position:absolute;left:3px;top:.62em;width:5px;height:5px;border-radius:50%;background:#53fc18}
    .kch-root .kch-news-list b{color:#fff}
    .kch-root .kch-logo.kch-logolink{cursor:pointer}
    .kch-root .kch-bakbody{display:flex;flex-direction:column;gap:8px;padding:10px;overflow-y:auto;min-height:0}
    .kch-root .kch-bak-why{margin:0 0 4px;font-size:12.5px;line-height:1.5;color:#adadb8}
    .kch-root .kch-bak-sub{margin:-3px 2px 6px;font-size:11.5px;line-height:1.45;color:#8a8a90}
    @keyframes kch-fade{from{opacity:0}to{opacity:1}}
    #kch-intro{left:0;top:0;width:100vw;height:100vh;max-width:none;background:transparent;border:0;border-radius:0;box-shadow:none;overflow:visible;pointer-events:none}
    #kch-intro .kch-tblock{position:fixed;inset:0;pointer-events:auto;background:transparent}
    #kch-intro .kch-tspot{position:fixed;border-radius:9px;box-shadow:0 0 0 9999px rgba(0,0,0,.62);outline:2px solid #53fc18;
      transition:left .25s,top .25s,width .25s,height .25s;pointer-events:none}
    #kch-intro .kch-tspot.kch-none{outline:none}
    #kch-intro .kch-tip{position:fixed;width:min(340px,calc(100vw - 24px));box-sizing:border-box;padding:14px 16px;background:#18181b;color:#efeff1;
      border:1px solid #53fc18;border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.7);pointer-events:auto;animation:kch-fade .2s ease-out}
    #kch-intro .kch-tip h4{display:flex;align-items:center;gap:8px;margin:0 0 7px;font-size:16px;font-weight:700;color:#53fc18}
    #kch-intro .kch-tlogo{width:24px;height:24px;border-radius:5px;flex:none}
    #kch-intro .kch-tip.kch-first .kch-tlogo{width:40px;height:40px;border-radius:8px}
    #kch-intro .kch-tip.kch-first h4{font-size:18px}
    #kch-intro .kch-tip p{margin:0;font-size:14px;line-height:1.55;white-space:pre-line}
    #kch-intro .kch-tip b{font-weight:800;color:#fff;border-bottom:2px solid #53fc18}
    #kch-intro .kch-arrow{position:absolute;width:14px;height:14px;background:#18181b;border:1px solid #53fc18;transform:rotate(45deg)}
    #kch-intro .kch-q{display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;box-sizing:border-box;margin-left:6px;border:1.5px solid #53fc18;border-radius:50%;
      font-size:11px;font-weight:700;color:#53fc18;cursor:help;position:relative;vertical-align:middle;white-space:normal}
    #kch-intro .kch-q .kch-qtip{display:none;position:absolute;right:-8px;bottom:calc(100% + 9px);width:250px;padding:9px 11px;background:#232326;border:1px solid #53fc18;
      border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.6);font-size:12px;font-weight:400;line-height:1.45;color:#efeff1;text-align:left;z-index:2}
    #kch-intro .kch-q:hover .kch-qtip,#kch-intro .kch-q:focus .kch-qtip{display:block}
    #kch-intro .kch-tlangs{display:none;flex-wrap:wrap;gap:6px;margin-top:12px}
    #kch-intro .kch-tip.kch-first .kch-tlangs{display:flex}
    #kch-intro .kch-tlang{display:inline-flex;align-items:center;padding:4px 9px;border:1px solid #3a3a3d;border-radius:6px;background:transparent;color:#efeff1;font-size:12px;cursor:pointer}
    #kch-intro .kch-tlang:hover{border-color:#53fc18}
    #kch-intro .kch-tlang.kch-cur{background:#53fc18;border-color:#53fc18;color:#0b0e0f;font-weight:700}
    #kch-intro .kch-tfoot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px}
    #kch-intro .kch-tcount{flex:1;text-align:center;font-size:12px;color:#adadb8}
    #kch-intro .kch-next{padding:6px 14px;border:0;border-radius:6px;background:#53fc18;color:#0b0e0f;font-weight:700;cursor:pointer}
    #kch-intro .kch-back{padding:6px 10px;border:1px solid #3a3a3d;border-radius:6px;background:transparent;color:#efeff1;cursor:pointer}
    #kch-intro .kch-back:hover{border-color:#53fc18}
    #kch-intro .kch-tbtns{display:flex;gap:6px}
    #kch-intro .kch-skip{padding:6px 4px;border:0;background:transparent;color:#adadb8;cursor:pointer}
    .kch-root .kch-fsrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 10px;min-height:40px;box-sizing:border-box;background:#232326;border:1px solid #3a3a3d;border-radius:6px;font-size:13px}
    .kch-root .kch-fsrow.kch-click{cursor:pointer;user-select:none}
    .kch-root .kch-fsrow.kch-click:hover{border-color:#53fc18}
    .kch-root .kch-valbtn{padding:3px 10px;border-radius:5px;background:#18181b;border:1px solid #3a3a3d;color:#53fc18;font-weight:700;font-size:12px;cursor:pointer;flex:none}
    .kch-root .kch-valbtn:hover{border-color:#53fc18}
    .kch-root .kch-menu-btn.kch-soon{opacity:.5;cursor:default}
    .kch-root .kch-menu-btn.kch-soon:hover{background:#232326}
    .kch-root .kch-tabbar{padding:10px 10px 0}
    .kch-root .kch-menu.kch-tabpane{display:none}
    .kch-root .kch-menu.kch-tabpane.kch-open{display:flex}
    @keyframes kch-tab-r{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:none}}
    @keyframes kch-tab-l{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
    .kch-root[data-tabdir="r"] .kch-menu.kch-tabpane.kch-open{animation:kch-tab-r .2s ease-out}
    .kch-root[data-tabdir="l"] .kch-menu.kch-tabpane.kch-open{animation:kch-tab-l .2s ease-out}
    .kch-root .kch-segbtn{text-align:center}
    .kch-root .kch-tabseg{position:relative}
    .kch-root .kch-segind{position:absolute;top:2px;bottom:2px;left:2px;width:calc((100% - 8px) / 3);border-radius:6px;background:#53fc18;transition:transform .22s ease}
    .kch-root .kch-tabseg[data-sel="fs"] .kch-segind{transform:translateX(calc(100% + 2px))}
    .kch-root .kch-cb{width:18px;height:18px;flex:none;box-sizing:border-box;border-radius:5px;border:2px solid #6b6b73;background:transparent;padding:0;cursor:pointer;position:relative;transition:background .15s ease,border-color .15s ease}
    .kch-root .kch-cb:hover{border-color:#adadb8}
    .kch-root .kch-cb[aria-checked="true"]{background:#53fc18;border-color:#53fc18}
    .kch-root .kch-cb[aria-checked="true"]::after{content:"";position:absolute;left:50%;top:46%;width:4px;height:8px;margin:-4px 0 0 -2px;box-sizing:content-box;border:solid #0b0e0f;border-width:0 2px 2px 0;transform:rotate(45deg)}
    .kch-root .kch-cb:disabled{opacity:.4;cursor:not-allowed}
    .kch-root .kch-q{display:inline-flex;align-items:center;justify-content:center;flex:none;width:16px;height:16px;box-sizing:border-box;border:1.5px solid #53fc18;border-radius:50%;font-size:10px;font-weight:700;color:#53fc18;cursor:help;position:relative}
    .kch-root .kch-q .kch-qtip{display:none;position:absolute;left:-90px;top:calc(100% + 8px);width:250px;padding:9px 11px;background:#232326;border:1px solid #53fc18;border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.6);font-size:12px;font-weight:400;line-height:1.45;color:#efeff1;text-align:left;z-index:5;white-space:normal}
    .kch-root .kch-q:hover .kch-qtip,.kch-root .kch-q:focus .kch-qtip{display:block}
    .kch-root .kch-transsel,.kch-root .kch-transin{width:100%;box-sizing:border-box;margin:2px 0;padding:7px 8px;border-radius:8px;border:1px solid #3a3a3d;background:#18181b;color:#efeff1;font:inherit;font-size:13px}
    .kch-root .kch-transin::placeholder{color:#7d7d85}
    .kch-root .kch-tselbtn{display:flex;align-items:center;gap:8px;text-align:left;cursor:pointer}
    .kch-root .kch-tselbtn:hover{border-color:#53fc18}
    .kch-root .kch-tselbtn .kch-tchev{margin-left:auto;color:#adadb8;font-size:11px}
    .kch-root .kch-tlistbox{max-height:170px;overflow-y:auto;margin-top:4px;border:1px solid #3a3a3d;border-radius:8px;background:#18181b;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.25) transparent}
    .kch-root .kch-tli{display:flex;align-items:center;gap:8px;padding:6px 9px;cursor:pointer;color:#efeff1;font-size:13px}
    .kch-root .kch-tli:hover{background:#2a2a2e}
    .kch-root .kch-tli.kch-cur{background:#232326;box-shadow:inset 2px 0 0 #53fc18}
    .kch-root .kch-tselwrap,.kch-root .kch-engwrap{width:68%}
    .kch-root .kch-engs{display:flex;gap:6px;margin:3px 0}
    .kch-root .kch-engcard{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;padding:9px 6px 8px;border:1px solid #3a3a3d;border-radius:9px;background:#18181b;color:#adadb8;font-size:12px;cursor:pointer}
    .kch-root .kch-engcard:hover{border-color:#53fc18}
    .kch-root .kch-engcard.kch-on{border-color:#53fc18;background:rgba(83,252,24,.1);color:#efeff1;font-weight:700}
    .kch-root .kch-engbadge{display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;background:#2a2a2e;color:#adadb8;font-size:15px;font-weight:700}
    .kch-root .kch-engcard.kch-on .kch-engbadge{background:#53fc18;color:#0b0e0f}
    #kch-settings{width:260px}
    .kch-root .kch-setbody{padding:8px 10px 10px;display:flex;flex-direction:column;gap:6px}
    .kch-root .kch-flrow{display:inline-flex;align-items:center;gap:8px}
    .kch-root .kch-transsel option{background:#18181b;color:#efeff1}
    .kch-root .kch-tabseg[data-sel="trans"] .kch-segind{transform:translateX(calc(200% + 4px))}
    [data-kch-tr]{display:block;margin-top:2px;font-size:12px;line-height:1.35;color:#9aa0a6;font-style:italic;word-break:break-word}
    .kch-root .kch-tabseg .kch-segbtn{position:relative;z-index:1;transition:color .22s ease;justify-content:center;line-height:1.2}
    .kch-root .kch-tabseg .kch-segbtn.kch-on{background:transparent}
    .kch-root .kch-seglabel{font-size:12px;color:#adadb8;padding:0 2px}
    .kch-root .kch-seg{display:flex;gap:2px;padding:2px;background:#18181b;border:1px solid #3a3a3d;border-radius:8px}
    .kch-root .kch-segbtn{flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 8px;border:0;border-radius:6px;background:transparent;color:#adadb8;font-size:12px;cursor:pointer}
    .kch-root .kch-segbtn.kch-on{background:#53fc18;color:#0b0e0f;font-weight:700}
    .kch-root .kch-segbtn[disabled]{opacity:.45;cursor:default}
    .kch-root .kch-segbtn i{font-style:normal;font-size:10px;font-weight:400}
    .kch-root .kch-tag{font-size:11px;color:#adadb8}
    .kch-root .kch-fav{padding:6px 0;border-bottom:1px solid #2a2a2e;position:relative;padding-right:44px;word-break:break-word}
    .kch-root .kch-fav .kch-fwho{font-weight:700;margin-right:6px}
    .kch-root .kch-fav .kch-star{opacity:1;top:5px}
    .kch-root .kch-time{color:#767680;font-size:11px;margin-right:6px}
    .kch-root .kch-isreply{border-left:2px solid #53fc18;padding-left:7px}
    .kch-root .kch-reply{display:flex;align-items:center;gap:4px;color:#8b8b95;font-size:11px;margin-bottom:2px;min-width:0}
    .kch-root .kch-reply svg{flex:none}
    .kch-root .kch-reply span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
    .kch-root .kch-emote{height:22px;width:auto;vertical-align:middle;margin:0 1px}
    .kch-root .kch-reply .kch-emote{height:14px}
    .kch-root .kch-empty{color:#767680;padding:14px 0;text-align:center}
    .kch-root mark{background:#53fc1840;color:inherit;border-radius:2px}
    .kch-root .kch-clickable{cursor:pointer}
    .kch-root .kch-clickable:hover{background:#ffffff0a}
    .kch-root .kch-msg.kch-sel,.kch-root .kch-fav.kch-sel{background:#53fc1818}
    .kch-root .kch-day{display:flex;align-items:center;gap:8px;margin:8px 0 4px;color:#8b8b95;font-size:11px;font-weight:600}
    .kch-root .kch-day i{flex:1;height:0;border-top:1px solid #3a3a3d}
    #kch-chain .kch-citem{padding:4px 6px;border-radius:4px;word-break:break-word}
    #kch-chain .kch-citem.kch-sel{background:#53fc1822}
    #kch-chain .kch-cnick{font-weight:700}
    #kch-chain .kch-missing .kch-ctext{opacity:.6;font-style:italic}
    #kch-ctrl{width:350px}
    .kch-root .kch-menu{display:flex;flex-direction:column;gap:6px;padding:10px;overflow-y:auto;min-height:0}
    .kch-root .kch-menu-btn{justify-content:space-between;gap:8px;width:100%;padding:8px 10px;font-size:13px;color:#efeff1;background:#232326;border:1px solid #3a3a3d;border-radius:6px}
    .kch-root .kch-menu-btn:hover{background:#2d2d31}
    .kch-root .kch-trow{display:flex;align-items:center;justify-content:flex-start;gap:10px;padding:2px 2px 2px 4px;font-size:13px;color:#efeff1}
    .kch-root .kch-switch,.kch-root .kch-switch:hover{position:relative;width:76px;height:22px;padding:0 9px;border-radius:11px;border:0;
      background:#53fc18;color:#0b0e0f;font-weight:800;font-size:10px;letter-spacing:.3px;justify-content:flex-start;flex:none;transition:background .15s}
    .kch-root .kch-switch .kch-knob{position:absolute;top:3px;left:calc(100% - 19px);width:16px;height:16px;border-radius:50%;background:#fff;
      box-shadow:0 1px 3px rgba(0,0,0,.4);transition:left .15s}
    .kch-root .kch-switch.kch-off,.kch-root .kch-switch.kch-off:hover{background:#3a3a3d;color:#adadb8;justify-content:flex-end}
    .kch-root .kch-switch.kch-off .kch-knob{left:3px;background:#8b8b95}
    .kch-root .kch-usearch{display:none;flex-direction:column;gap:6px}
    .kch-root .kch-usearch.kch-open{display:flex}
    .kch-root .kch-uinput{margin:0}
    .kch-root .kch-ures{max-height:200px;overflow-y:auto;display:flex;flex-direction:column}
    .kch-root .kch-uitem{justify-content:space-between;gap:8px;width:100%;padding:5px 8px;font-size:13px;color:#efeff1}
    .kch-root .kch-uitem .kch-ucount{color:#767680;font-size:11px;flex:none}
    .kch-root .kch-uitem.kch-sel,.kch-root .kch-uitem:focus-visible{outline:2px solid #53fc18;outline-offset:-2px}
    .kch-root .kch-uitem.kch-cur,.kch-root .kch-uitem.kch-cur .kch-ucount{color:#53fc18}
    .kch-root .kch-uitem.kch-cur .kch-ucount{font-size:13px}
    .kch-root .kch-uhint{color:#767680;font-size:12px;padding:6px 2px}
    .kch-root .kch-mi-ico{display:inline-flex;color:#adadb8;flex:none}
    @keyframes kch-in-down{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
    @keyframes kch-in-up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    .kch-root.kch-anim-down{animation:kch-in-down .18s ease-out}
    .kch-root.kch-anim-up{animation:kch-in-up .18s ease-out}
    div[data-index] button[data-prevent-expand][disabled]{pointer-events:none!important}
  `;

  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
  }

  // Tam ekranda sadece tam ekran yapılan kutu ve içindekiler görünür.
  // Bu yüzden pencereler, varsa tam ekran kutusunun içine eklenir.
  function getHost() {
    const fs = document.fullscreenElement || document.webkitFullscreenElement;
    if (fs && !['VIDEO', 'IFRAME', 'IMG', 'CANVAS'].includes(fs.tagName)) return fs;
    return document.body;
  }

  // ---- Tam ekranda sütun chat ----
  // Chat, tam ekran yapılan oynatıcı kutusunun dışında olduğu için tam ekranda görünmez.
  // Tam ekrana girince chat'in kendi kabuğu (olduğu gibi, yeniden oluşturulmadan) kutunun sağına taşınır,
  // video yana daralır; çıkınca chat eski yerine konur.
  // Ayarlar: mode (şimdilik sadece 'column'), width, auto (tam ekrana girince chat açık mı), side
  const FSSET_KEY = 'kch_fsset';
  const FS_WIDTHS = { default: 0, narrow: 280, wide: 400, max: 520 }; // px; 0: Kick'in kendi genişliği
  const FS_SIDES = ['right', 'left'];
  const fsSet = { mode: 'column', width: 'default', auto: true, side: 'right' };
  // Pop-up chat: size (küçük/orta/büyük/maksimum ya da custom + cw,ch ekran oranı), pos (köşe: bl/br/tl/tr ya da custom + x,y ekran oranı),
  // lock (sürükleyerek taşıma kilidi), sizeLock (boyut kilidi), op: arka plan opaklığı %, blur: bulanıklık px
  const POP_KEY = 'kch_popup';
  const POP_SIZES = { small: [300, 310], medium: [380, 450], large: [470, 570], max: [570, 730] }; // px (genişlik, yükseklik)
  const POP_POS = ['bl', 'br', 'tl', 'tr'];
  const POP_DEFAULT = { size: 'medium', pos: 'bl', x: 0.02, y: 0.5, cw: 0.2, ch: 0.4, lock: true, sizeLock: true, op: 45, blur: 14 };
  const popSet = Object.assign({}, POP_DEFAULT);
  try {
    const ps = GM_getValue(POP_KEY, null);
    if (ps && typeof ps === 'object') {
      ['x', 'y', 'cw', 'ch', 'op', 'blur'].forEach((k) => { if (typeof ps[k] === 'number' && isFinite(ps[k])) popSet[k] = ps[k]; });
      if (own(POP_SIZES, ps.size) || ps.size === 'custom') popSet.size = ps.size;
      if (POP_POS.includes(ps.pos) || ps.pos === 'custom') popSet.pos = ps.pos;
      if (typeof ps.lock === 'boolean') popSet.lock = ps.lock;
      if (typeof ps.sizeLock === 'boolean') popSet.sizeLock = ps.sizeLock;
    }
  } catch (e) { /* yoksay */ }
  const savePopSet = () => { try { GM_setValue(POP_KEY, Object.assign({}, popSet)); } catch (e) { /* yoksay */ } };
  try {
    if (GM_getValue(FSCHAT_KEY, true) === false) fsSet.auto = false; // eski tek anahtardan taşı
    const saved = GM_getValue(FSSET_KEY, null);
    if (saved && typeof saved === 'object') {
      if (own(FS_WIDTHS, saved.width)) fsSet.width = saved.width;
      if (FS_SIDES.includes(saved.side)) fsSet.side = saved.side;
      if (saved.mode === 'column' || saved.mode === 'popup') fsSet.mode = saved.mode;
      if (typeof saved.auto === 'boolean') fsSet.auto = saved.auto;
    }
  } catch (e) { /* yoksay */ }
  let fsEnterHidden = false; // mod geçişinde yeni chat gizli başlar, sonra animasyonla açılır
  let fsModeBusy = false;
  const fsChatEnabled = () => fsSet.mode === 'column' || fsSet.mode === 'popup';

  function saveFsSet(patch) {
    Object.assign(fsSet, patch);
    try { GM_setValue(FSSET_KEY, { mode: fsSet.mode, width: fsSet.width, auto: fsSet.auto, side: fsSet.side }); } catch (e) { /* yoksay */ }
    applyFsSettings();
  }

  // Genişlik ve taraf ayarını açık olan tam ekran chat'e uygular
  function applyFsSettings() {
    if (!fsChat) return;
    const c = fsChat.container;
    const px = FS_WIDTHS[fsSet.width];
    if (px) c.style.setProperty('--kch-fs-w', 'min(' + px + 'px,45vw)'); else c.style.removeProperty('--kch-fs-w');
    c.setAttribute('data-kch-side', fsSet.side);
    fsChat.setW();
  }

  // Chat sütununun en dıştaki kabuğu: oynatıcı alanı (main) ile aynı satırda duran kardeşi
  function findChatUnit() {
    // Klip önizlemesi gibi pencerelerin (role=dialog) içinde de aynı id'li bir chat paneli olur; sayfanın kendi chat'i seçilir
    const room = [...document.querySelectorAll('#channel-chatroom')].find((r) => !r.closest('[role="dialog"]'));
    const main = document.querySelector('main[data-theatre-mode-container]');
    if (!room || !main) return null;
    let u = room;
    while (u.parentElement && !u.parentElement.contains(main)) u = u.parentElement;
    return (u.parentElement && u !== document.body && !u.contains(main)) ? u : null;
  }

  function enterFsChat(fs) {
    if (fsChat || !fsChatEnabled() || !fs.querySelector('video')) return;
    if (fs.closest('[role="dialog"]')) return; // klip önizlemesi gibi pencerelerde chat taşınmaz
    const unit = findChatUnit();
    if (!unit || fs.contains(unit)) return;
    if (fsSet.mode === 'popup') { enterPopChat(fs, unit); return; }
    fsChat = { mode: 'column', unit, parent: unit.parentElement, next: unit.nextSibling, container: fs, ro: null, marked: [] };
    // Kontrol katmanları (mutlak konumlu çocuklar) sohbetin üstüne binmesin
    [...fs.children].forEach((c) => {
      if (getComputedStyle(c).position === 'absolute') { c.setAttribute('data-kch-ovl', '1'); fsChat.marked.push(c); }
    });
    fsChatHidden = fsEnterHidden || !fsSet.auto;
    // Kick bu kutunun class'ını yeniden yazabildiği için işaretler class değil data- özniteliği
    fs.setAttribute('data-kch-fs', fsChatHidden ? 'off' : '1');
    unit.setAttribute('data-kch-unit', '1');
    fs.appendChild(unit);
    // Chat'in üstündeki kapatma düğmesi Kick'in durumunu değil sadece tam ekrandaki görünümü değiştirir
    fsChat.onClick = (e) => {
      const b = e.target instanceof Element ? e.target.closest('button') : null;
      if (b && unit.contains(b) && b.querySelector('svg[data-ds-icon="CollapseRight"]')) {
        e.preventDefault();
        e.stopPropagation();
        setFsChatHidden(true);
      }
    };
    unit.addEventListener('click', fsChat.onClick, true);
    const openBtn = h('button', 'kch-fsopen');
    openBtn.type = 'button';
    openBtn.innerHTML = ICON.chat;
    openBtn.title = tr('fsChatShow');
    openBtn.onclick = () => setFsChatHidden(false);
    fs.appendChild(openBtn);
    fsChat.openBtn = openBtn;
    fsChat.setW = () => fs.style.setProperty('--kch-chat-w', Math.round(unit.getBoundingClientRect().width) + 'px');
    applyFsSettings();
    fsChat.ro = new ResizeObserver(fsChat.setW);
    fsChat.ro.observe(unit);
  }

  // ---- Pop-up chat: videonun üstünde yüzen, cam efektli chat ----
  // Boyutu ve köşesi panelden seçilir; kilit açılırsa üstündeki ince şeritten tutulup taşınabilir.
  // Yazı yazma alanı fare üzerine gelmedikçe gizlenir, üstteki bağış şeridi ve alttaki düğme çubuğu gösterilmez.
  const popClamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const POP_MARGIN = 16, POP_BOTTOM = 64; // alt boşluk oynatıcı kontrol çubuğuna yer bırakır

  // Konum / boyut / saydamlık ayarlarını (CSS değişkenleri) tam ekran kutusuna uygular.
  // Alt köşelerde oynatıcı kontrol çubuğu görünürken chat onun üstüne çıkar, gizlenince (cursor-none) aşağı iner.
  function applyPop() {
    if (!fsChat || fsChat.mode !== 'popup') return;
    const c = fsChat.container;
    const r = c.getBoundingClientRect();
    const W = Math.max(r.width, 1), H = Math.max(r.height, 1);
    const maxH = H - POP_MARGIN - POP_BOTTOM;
    let w, hh;
    if (popSet.size === 'custom') {
      w = popClamp(popSet.cw * W, 240, W - 2 * POP_MARGIN);
      hh = popClamp(popSet.ch * H, 180, maxH);
    } else {
      const sz = POP_SIZES[popSet.size] || POP_SIZES.medium;
      w = popClamp(sz[0], 200, W - 2 * POP_MARGIN);
      hh = popClamp(sz[1], 160, maxH);
    }
    const custom = popSet.pos === 'custom';
    const bottomAnchor = !custom && popSet.pos[0] === 'b';
    const rightAnchor = !custom && popSet.pos[1] === 'r';
    let x, y, yIdle;
    if (custom) {
      x = popClamp(popSet.x * W, 0, W - w);
      y = yIdle = popClamp(popSet.y * H, 0, H - hh);
    } else {
      x = rightAnchor ? W - w - POP_MARGIN : POP_MARGIN;
      y = bottomAnchor ? H - hh - POP_BOTTOM : POP_MARGIN;
      yIdle = bottomAnchor ? H - hh - POP_MARGIN : POP_MARGIN;
    }
    // Boyutlandırma tutamacı: sabitlenen köşenin karşısındaki köşede
    const handleRight = !rightAnchor, handleBottom = !bottomAnchor;
    fsChat.cur = { x, y, w, h: hh, W, H, handleRight, handleBottom };
    const st = c.style;
    st.setProperty('--kch-px', Math.round(x) + 'px');
    st.setProperty('--kch-py', Math.round(y) + 'px');
    st.setProperty('--kch-pyi', Math.round(yIdle) + 'px');
    st.setProperty('--kch-pw', Math.round(w) + 'px');
    st.setProperty('--kch-ph', Math.round(hh) + 'px');
    st.setProperty('--kch-rx', Math.round(handleRight ? x + w - 24 : x) + 'px');
    st.setProperty('--kch-ry', Math.round(handleBottom ? y + hh - 24 : y) + 'px');
    st.setProperty('--kch-pa', String(popClamp(popSet.op, 0, 100) / 100));
    st.setProperty('--kch-pb', popClamp(popSet.blur, 0, 40) + 'px');
    if (popSet.lock) c.removeAttribute('data-kch-unlock'); else c.setAttribute('data-kch-unlock', '1');
    if (popSet.sizeLock) c.removeAttribute('data-kch-resize'); else c.setAttribute('data-kch-resize', '1');
    if (fsChat.resizer) fsChat.resizer.style.cursor = handleRight === handleBottom ? 'nwse-resize' : 'nesw-resize';
  }

  // Ayar değişikliğini kaydedip açık chat'e uygular
  function savePop(patch) {
    Object.assign(popSet, patch);
    savePopSet();
    applyPop();
  }

  // Sürükleme: taşıma (kilit açıkken üst şerit) ya da boyutlandırma (boyut kilidi açıkken köşe tutamacı)
  function bindPopDrag(el, resize) {
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !fsChat || fsChat.mode !== 'popup' || !fsChat.cur) return;
      if (resize ? popSet.sizeLock : popSet.lock) return;
      e.preventDefault();
      e.stopPropagation();
      const cur = fsChat.cur;
      const start = { px: e.clientX, py: e.clientY, x: cur.x, y: cur.y, w: cur.w, h: cur.h };
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* yoksay */ }
      fsChat.container.setAttribute('data-kch-dragging', '1');
      const move = (ev) => {
        if (!fsChat || !fsChat.cur) return;
        const k = fsChat.cur;
        const dx = ev.clientX - start.px, dy = ev.clientY - start.py;
        if (resize) {
          const w = popClamp(start.w + (k.handleRight ? dx : -dx), 240, k.W - 2 * POP_MARGIN);
          const hh = popClamp(start.h + (k.handleBottom ? dy : -dy), 180, k.H - POP_MARGIN - POP_BOTTOM);
          popSet.size = 'custom';
          popSet.cw = w / k.W;
          popSet.ch = hh / k.H;
        } else {
          popSet.pos = 'custom';
          popSet.x = popClamp(start.x + dx, 0, k.W - k.w) / k.W;
          popSet.y = popClamp(start.y + dy, 0, k.H - k.h) / k.H;
        }
        applyPop();
      };
      const up = () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', up);
        el.removeEventListener('pointercancel', up);
        if (fsChat) fsChat.container.removeAttribute('data-kch-dragging');
        savePopSet();
        if (fsSetEl) renderFsSettings();
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
    });
  }

  // Kaydırma çubuğunu mesaj listesine göre günceller; sabitlenmiş mesajı (yeni ise) Kick'in kendi "gizle" düğmesiyle kapatır
  function popTick() {
    if (!fsChat || fsChat.mode !== 'popup') return;
    const msgs = fsChat.unit.querySelector('#chatroom-messages');
    const sb = fsChat.sb, thumb = fsChat.thumb;
    fsChat.msgs = msgs || null;
    if (msgs && sb && thumb) {
      // Çubuk, yazı yazma alanının (footer) üstünde bitsin
      const ur = fsChat.unit.getBoundingClientRect(), mr = msgs.getBoundingClientRect();
      const foot = fsChat.unit.querySelector('#chatroom-footer');
      let bottom = mr.bottom;
      if (foot) bottom = Math.min(bottom, foot.getBoundingClientRect().top);
      const hh = Math.round(bottom - ur.top - 16 - 6);
      if (hh > 40) sb.style.height = hh + 'px';
      const over = msgs.scrollHeight - msgs.clientHeight;
      if (over <= 1) sb.classList.add('kch-none');
      else {
        sb.classList.remove('kch-none');
        const th = sb.clientHeight;
        const tH = Math.max(28, Math.round(th * msgs.clientHeight / msgs.scrollHeight));
        thumb.style.height = tH + 'px';
        thumb.style.top = Math.round((th - tH) * Math.max(0, Math.min(1, msgs.scrollTop / over))) + 'px';
      }
    }
    let modal = null;
    try { modal = fsChat.unit.querySelector('[data-testid="pinned-message-modal"]'); } catch (err) { /* yoksay */ }
    if (modal) {
      // Kararlı anahtar: sadece mesaj metni (başlık/zamanlayıcı değişse de aynı kalır)
      const ce = modal.querySelector('[data-testid="pinned-message-content"]');
      const key = ((ce ? ce.textContent : modal.textContent) || '').trim().slice(0, 60);
      if (key && key !== fsChat.pinSeen) {
        fsChat.pinSeen = key;
        const ic = modal.querySelector('svg[data-ds-icon="EyeStrikeout"]');
        const btn = ic && ic.closest('button');
        if (btn) { btn.click(); fsChat.pinAutoHid = true; } // Kick'in kendi "gizle" düğmesi; kullanıcı Kick'in pin düğmesiyle açar
      }
    }
  }

  function enterPopChat(fs, unit) {
    fsChat = { mode: 'popup', unit, parent: unit.parentElement, next: unit.nextSibling, container: fs, ro: null, marked: [], onClick: null };
    fsChatHidden = fsEnterHidden || !fsSet.auto;
    fs.setAttribute('data-kch-pop', fsChatHidden ? 'off' : '1');
    unit.setAttribute('data-kch-popunit', '1');
    fs.appendChild(unit);
    // Kilit açıkken görünen ince taşıma şeridi
    const handle = h('div', 'kch-pophandle');
    ['click', 'dblclick'].forEach((t) => handle.addEventListener(t, (e) => e.stopPropagation()));
    bindPopDrag(handle, false);
    fs.appendChild(handle);
    // Boyut kilidi açıkken görünen köşe tutamacı
    const resizer = h('div', 'kch-popresize');
    resizer.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
    ['click', 'dblclick'].forEach((t) => resizer.addEventListener(t, (e) => e.stopPropagation()));
    bindPopDrag(resizer, true);
    fs.appendChild(resizer);
    const openBtn = h('button', 'kch-fsopen');
    openBtn.type = 'button';
    openBtn.innerHTML = ICON.chat;
    openBtn.title = tr('fsChatShow');
    openBtn.onclick = () => setFsChatHidden(false);
    fs.appendChild(openBtn);
    fsChat.onClick = (e) => { // başlık gizlenemese bile Kick'in kapatma düğmesi Kick'in durumunu değiştirmesin
      const b = e.target instanceof Element ? e.target.closest('button') : null;
      if (b && unit.contains(b) && b.querySelector('svg[data-ds-icon="CollapseRight"]')) {
        e.preventDefault();
        e.stopPropagation();
        setFsChatHidden(true);
      }
    };
    unit.addEventListener('click', fsChat.onClick, true);
    Object.assign(fsChat, { handle, resizer, openBtn, setW: applyPop, pinSeen: '' });
    fs.setAttribute('data-kch-noanim', '1'); // ilk yerleşimde kayma animasyonu olmasın
    applyPop();
    requestAnimationFrame(() => requestAnimationFrame(() => fs.removeAttribute('data-kch-noanim')));
    fsChat.ro = new ResizeObserver(applyPop);
    fsChat.ro.observe(fs);
    popTick();
    fsChat.timer = setInterval(popTick, 350);
  }

  // Chat'in tarafını değiştirir. Açıksa eski kenardan ekran dışına kayar, karşı kenardan içeri girer
  // (ekranı dolanıp gelmiş gibi); kapalıysa ya da tam ekranda değilse sadece ayarı değiştirir.
  function changeFsSide(side) {
    if (!fsChat || fsChatHidden || fsChat.sliding || side === fsSet.side) { saveFsSet({ side }); return; }
    const c = fsChat.container;
    fsChat.sliding = true;
    c.setAttribute('data-kch-slide', fsSet.side); // eski kenara doğru kayarak çıkar
    setFsChatHidden(true);
    setTimeout(() => {
      if (!fsChat || fsChat.container !== c) return;
      c.setAttribute('data-kch-notrans', '1');
      c.setAttribute('data-kch-slide', side);     // yeni kenarın dışında başlar
      saveFsSet({ side });
      void c.offsetWidth;                         // başlangıç konumu animasyonsuz uygulansın
      c.removeAttribute('data-kch-notrans');
      c.removeAttribute('data-kch-slide');        // yerine doğru kayarak girer
      setFsChatHidden(false);
      fsChat.sliding = false;
    }, 300);
  }

  function setFsChatHidden(hidden) {
    fsChatHidden = hidden;
    if (!fsChat) return;
    const c = fsChat.container;
    // Açılıp kapanırken genişlik yumuşakça değişir; bu sırada chat kutudan taşmasın diye kırpılır
    c.setAttribute('data-kch-anim', '1');
    clearTimeout(fsChat.animTimer);
    fsChat.animTimer = setTimeout(() => { if (fsChat) fsChat.container.removeAttribute('data-kch-anim'); }, 320);
    c.setAttribute(fsChat.mode === 'popup' ? 'data-kch-pop' : 'data-kch-fs', hidden ? 'off' : '1');
    fsChat.setW();
  }

  function exitFsChat() {
    if (!fsChat) return;
    const { unit, parent, next, container, ro, marked, onClick, openBtn, handle, resizer, sb, timer } = fsChat;
    clearTimeout(fsChat.animTimer);
    const pinAutoHid = fsChat.pinAutoHid;
    fsChat = null;
    if (ro) ro.disconnect();
    ['data-kch-anim', 'data-kch-slide', 'data-kch-notrans'].forEach((a) => container.removeAttribute(a));
    if (onClick) unit.removeEventListener('click', onClick, true);
    openBtn.remove();
    if (handle) handle.remove();
    if (resizer) resizer.remove();
    if (sb) sb.remove();
    if (timer) clearInterval(timer);
    const pinRestore = !!(pinAutoHid);
    marked.forEach((c) => c.removeAttribute('data-kch-ovl'));
    container.removeAttribute('data-kch-fs');
    container.removeAttribute('data-kch-pop');
    container.removeAttribute('data-kch-unlock');
    container.removeAttribute('data-kch-resize');
    container.removeAttribute('data-kch-noanim');
    container.removeAttribute('data-kch-dragging');
    ['--kch-chat-w', '--kch-fs-w', '--kch-px', '--kch-py', '--kch-pw', '--kch-ph', '--kch-pa', '--kch-pb', '--kch-pyi', '--kch-rx', '--kch-ry'].forEach((v) => container.style.removeProperty(v));
    container.removeAttribute('data-kch-side');
    unit.removeAttribute('data-kch-unit');
    unit.removeAttribute('data-kch-popunit');
    if (parent.isConnected) parent.insertBefore(unit, next && next.parentNode === parent ? next : null);
    else unit.remove();
    if (pinRestore) { // pop-up'ta gizlediğimiz sabitli mesajı normal chat'e dönerken geri aç
      setTimeout(() => {
        try {
          if (unit.querySelector('[data-testid="pinned-message-modal"]')) return;
          const pb = [...unit.querySelectorAll('button')].find((x) => x.querySelector('svg[data-ds-icon="Pin"]'));
          if (pb) pb.click();
        } catch (err) { /* yoksay */ }
      }, 150);
    }
  }

  // Chat şekli (sütun / pop-up) değişince: tam ekranda chat açıksa eskisi animasyonla kapanır (sütun kenara kayar,
  // pop-up solarak küçülür), yenisi animasyonla açılır; değilse sadece ayar değişir.
  function setFsMode(mode) {
    if (mode !== 'column' && mode !== 'popup') return;
    if (fsSet.mode === mode || fsModeBusy) { refreshControlWindow(); return; }
    const done = () => { refreshControlWindow(); if (fsSetEl) renderFsSettings(); };
    if (!fsChat || fsChatHidden || fsChat.sliding) {
      const hid = fsChatHidden;
      saveFsSet({ mode });
      fsEnterHidden = hid; // gizliyken yeni chat da gizli kurulsun; önce açılıp sonra kapanan bir yanıp sönme olmasın
      syncFsChat();
      fsEnterHidden = false;
      if (fsChat && fsChatHidden !== hid) setFsChatHidden(hid);
      done();
      return;
    }
    const c = fsChat.container;
    fsModeBusy = true;
    if (fsChat.mode === 'column') c.setAttribute('data-kch-slide', fsSet.side); // kenara doğru kayarak çıkar
    setFsChatHidden(true);
    saveFsSet({ mode }); // seçili şekil hemen görünsün (chat henüz eskisi)
    done();
    setTimeout(() => {
      fsModeBusy = false;
      if (!fsChat || fsChat.container !== c) return; // bu sırada tam ekrandan çıkıldı
      fsEnterHidden = true;
      syncFsChat(); // eskisini kaldırır, yenisini gizli kurar
      fsEnterHidden = false;
      if (!fsChat) return;
      setTimeout(() => { if (fsChat) setFsChatHidden(false); }, 60); // yenisi animasyonla açılır
    }, 320);
  }

  function syncFsChat() {
    const fs = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsModeBusy && fsChat && fsChat.container === fs) return; // mod geçiş animasyonu sürerken yer değiştirme
    if (fsChat && (fsChat.container !== fs || fsChat.mode !== fsSet.mode)) exitFsChat();
    if (fs && !fsChat) enterFsChat(fs);
  }

  // Tam ekrana girilip çıkılınca açık pencereler yeni kutuya taşınır
  function moveToHost() {
    syncFsChat();
    closeControlWindow(); // düğme değişeceği için kontrol penceresi kapanır
    closeFavs();
    closeLangWindow();
    closeSettings();
    closeFsSettings();
    closeBackup();
    closeAdWindow();
    if (introEl) { restoreTourMode(); window.removeEventListener('resize', placeIntro); introEl.remove(); introEl = null; } // tam ekran değişince tur kapanır (görülmüş sayılmaz, tekrar açılır)
    fsChangeAt = Date.now();
    const host = getHost();
    if (panel && panel.parentElement !== host) host.appendChild(panel);
    if (chainEl && chainEl.parentElement !== host) host.appendChild(chainEl);
    if (panel && cardEl) refindCard(); // karta bağlıydı: Kick kartı yenilendiyse yeni karta bağlan
  }

  // Veri değişince (yeni mesaj, başka sekmeden gelen kayıt, yeni emote) açık pencereleri tazeler.
  // userKey verilirse sadece o kullanıcının paneli yenilenir.
  function refreshUI(slug, userKey) {
    if (panel && panel.dataset.slug === slug && (userKey === undefined || panel.dataset.user === userKey)) {
      renderPanel(panel.dataset.user);
    }
    scheduleChainRefresh();
  }

  function renderPanelIfOpen() { if (panel) renderPanel(panel.dataset.user); }

  // Panel ve favoriler açıksa ikisini de yeniden çizer (zincir seçimi vurgusu değişince vb.)
  function renderOpenLists() {
    renderPanelIfOpen();
    if (favEl) renderFavs();
  }

  // ---- Pencere ve küçük arayüz parçaları ----
  // Ortak pencere iskeleti: #id, .kch-root ve içerik; tam ekran kutusuna (getHost) eklenir
  function createWindow(id, htmlParts, extraClass) {
    const w = document.createElement('div');
    w.id = id;
    w.className = 'kch-root' + (extraClass ? ' ' + extraClass : '');
    w.setAttribute('data-kb', KB_TAG);
    w.innerHTML = htmlParts.join('');
    localize(w);
    getHost().appendChild(w);
    return w;
  }

  function fillLogo(root) {
    const logo = root.querySelector('.kch-logo');
    logo.src = LOGO;
    logo.title = CREDIT;
    logo.onerror = () => logo.remove();
  }

  function emptyState(list, text) {
    list.appendChild(h('div', 'kch-empty', text));
  }

  // Günler arasına konan "── 15.01.2025 ──" çizgisi
  function daySep(ts) {
    const d = h('div', 'kch-day');
    d.innerHTML = '<i></i><span></span><i></i>';
    d.querySelector('span').textContent = fmtDate(ts);
    return d;
  }

  function timeEl(ts) {
    return h('span', 'kch-time', fmtTime(ts));
  }

  // Yanıtlanan mesajın küçük önizleme satırı
  function replyPreview(text, emotes) {
    const rp = h('div', 'kch-reply');
    rp.innerHTML = ICON.reply;
    const rt = document.createElement('span');
    appendRich(rt, text, emotes, false);
    rp.appendChild(rt);
    return rp;
  }

  // Yanıtlı bir mesaj satırını tıklanınca yanıt zincirini açacak şekilde işaretler
  function bindChainClick(row, slug, key, entry, fromFav) {
    row.classList.add('kch-isreply', 'kch-clickable');
    if (chainSel === entry) row.classList.add('kch-sel');
    row.title = tr('showChain');
    row.onclick = () => {
      if (hasTextSelection()) return; // metin seçiyorsa açma
      toggleChain(slug, key, entry, fromFav);
    };
  }

  // http(s):// ya da www. ile başlayan sözcük; sondaki noktalama linke dahil edilmez
  const LINK_RE = /^((?:https?:\/\/|www\.)[^\s]*?[^\s.,!?;:)\]'"])([.,!?;:)\]'"]*)$/i;

  // Metindeki bilinen emote adlarını resme çevirerek parent'a ekler
  function appendRich(parent, text, emotes, markIt) {
    const holder = markIt ? document.createElement('mark') : parent;
    text.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      const lm = LINK_RE.exec(part);
      if (lm) {
        const a = document.createElement('a');
        a.className = 'kch-link';
        a.href = /^www\./i.test(lm[1]) ? 'https://' + lm[1] : lm[1];
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = lm[1];
        a.addEventListener('click', (e) => e.stopPropagation()); // yanıt satırının tıklamasını tetiklemesin
        holder.appendChild(a);
        if (lm[2]) holder.appendChild(document.createTextNode(lm[2]));
      } else if (emotes && own(emotes, part)) {
        const img = document.createElement('img');
        img.className = 'kch-emote';
        img.src = emotes[part];
        img.alt = part;
        img.title = part;
        img.loading = 'lazy';
        img.onerror = () => img.replaceWith(document.createTextNode(part)); // resim açılmazsa adı yazılsın
        holder.appendChild(img);
      } else {
        holder.appendChild(document.createTextNode(part));
      }
    });
    if (markIt) parent.appendChild(holder);
  }

  // Arama kelimesini vurgulayarak (ve emote'ları resme çevirerek) ekler
  function appendWithHighlight(parent, text, q, emotes) {
    let idx = q ? text.toLowerCase().indexOf(q) : -1;
    if (idx >= 0) { // eşleşme bir linkin içine denk geliyorsa linki bölmemek için vurgulama
      const re = /(?:https?:\/\/|www\.)\S+/gi;
      let m;
      while ((m = re.exec(text))) { if (idx < m.index + m[0].length && idx + q.length > m.index) { idx = -1; break; } }
    }
    if (idx < 0) { appendRich(parent, text, emotes, false); return; }
    appendRich(parent, text.slice(0, idx), emotes, false);
    appendRich(parent, text.slice(idx, idx + q.length), emotes, true);
    appendRich(parent, text.slice(idx + q.length), emotes, false);
  }

  // ---- Mesaj satırı düğmeleri ----
  // Metni panoya kopyalar (Clipboard API olmazsa eski yöntem)
  function copyText(text) {
    const legacy = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      getHost().appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { /* kopyalanamadı */ }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(legacy);
    else legacy();
  }

  function copyBtn(text) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'kch-copy';
    b.title = tr('copy');
    b.innerHTML = ICON.copy;
    b.onclick = (e) => {
      e.stopPropagation();
      copyText(text);
      b.classList.add('kch-done');
      b.innerHTML = ICON.check;
      b.title = tr('copied');
      setTimeout(() => { b.classList.remove('kch-done'); b.innerHTML = ICON.copy; b.title = tr('copy'); }, 1200);
    };
    return b;
  }

  function starBtn(slug, key, m, on) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'kch-star' + (on ? ' kch-on' : '');
    b.title = on ? tr('favRemove') : tr('favAdd');
    b.innerHTML = on ? ICON.starOn : ICON.star;
    b.onclick = (e) => {
      e.stopPropagation();
      const nowOn = toggleFav(slug, key, m);
      b.classList.toggle('kch-on', nowOn);
      b.title = nowOn ? tr('favRemove') : tr('favAdd');
      b.innerHTML = nowOn ? ICON.starOn : ICON.star;
    };
    return b;
  }

  // =====================================================================
  // 9. KULLANICI PANELİ (nick tıklayınca açılan geçmiş)
  // =====================================================================
  // Metin dosyası için mesaj listesini gün başlıklı satırlara çevirir.
  // items: [{ ts, who (isteğe bağlı), reply, text }]
  function logLines(items) {
    const newDay = dayChangeDetector();
    const lines = [];
    items.forEach(({ ts, who, reply, text }) => {
      if (newDay(ts)) lines.push('', '── ' + fmtDate(ts) + ' ──');
      lines.push('[' + fmtTime(ts) + '] ' + (who !== undefined ? who + ': ' : '') + (reply ? '↩ (' + reply + ') ' : '') + text);
    });
    return lines;
  }

  function downloadLog(fileName, title, items) {
    const lines = [title, tr('exportedAt', { date: new Date().toLocaleString(LOCALES[lang]) }), ''].concat(logLines(items));
    downloadFile(fileName, '\ufeff' + lines.join('\n') + '\n', 'text/plain;charset=utf-8');
  }

  // Tek bir kullanıcının kayıtlarını okunur bir .txt dosyası olarak indirir
  function exportUser(slug, key) {
    const u = getUser(load(slug), key);
    if (!u || !u.msgs.length) return;
    const safe = String(u.name).replace(/[^\w.-]+/g, '_').slice(0, 40) || 'kullanici';
    downloadLog('kick-' + slug + '-' + safe + '.txt', tr('userLogTitle', { name: u.name, slug, count: msgCount(u.msgs.length) }),
      u.msgs.map((m) => ({ ts: m[0], reply: m[2], text: m[1] })));
  }

  function renderPanel(key) {
    if (!panel) return;
    const slug = panel.dataset.slug;
    const data = load(slug);
    const u = getUser(data, key);
    const list = panel.querySelector('.kch-list');
    const q = panel.querySelector('.kch-search').value.trim().toLowerCase();
    const atBottom = list.scrollHeight - list.scrollTop - list.clientHeight < 30;

    panel.querySelector('.kch-title').textContent = u ? u.name : key;
    panel.querySelector('.kch-count').textContent = msgCount(u ? u.msgs.length : 0);
    list.textContent = '';

    const emotes = data.emotes || {};
    const msgs = u ? u.msgs.filter((m) => !q || m[1].toLowerCase().includes(q)) : [];
    if (!msgs.length) {
      emptyState(list, tr(u ? 'noMatch' : (recordsEveryone(panel.dataset.slug) || isSelf(panel.dataset.user) ? 'noUserMsgs' : 'noUserMsgsOff')));
      return;
    }

    // Mesajlar birden fazla güne yayılıyorsa (ya da hepsi bugün değilse) günler arasına tarihli çizgi konur
    const days = new Set(msgs.map((m) => dayKey(m[0])));
    const showDays = days.size > 1 || !days.has(dayKey(Date.now()));
    const newDay = dayChangeDetector();

    msgs.forEach((m) => {
      const ts = m[0], text = m[1], reply = m[2];
      if (showDays && newDay(ts)) list.appendChild(daySep(ts));
      const row = h('div', 'kch-msg');
      if (reply) {
        bindChainClick(row, slug, key, m, false);
        row.appendChild(replyPreview(reply, emotes));
      }
      row.appendChild(timeEl(ts));
      appendWithHighlight(row, text, q, emotes);
      row.appendChild(starBtn(slug, key, m, favIndex(data, key, ts) >= 0));
      row.appendChild(copyBtn(text));
      list.appendChild(row);
    });

    if (atBottom || list.dataset.init !== '1') {
      list.scrollTop = list.scrollHeight;
      list.dataset.init = '1';
    }
  }

  // Panel sürüklenebilir (sadece kartın altına bağlanmamışken)
  function enableDrag(head) {
    head.addEventListener('mousedown', (e) => {
      if (e.target.tagName === 'BUTTON' || panel.dataset.docked === '1') return;
      const r = panel.getBoundingClientRect();
      const dx = e.clientX - r.left, dy = e.clientY - r.top;
      const move = (ev) => {
        panel.style.left = Math.max(0, Math.min(innerWidth - 60, ev.clientX - dx)) + 'px';
        panel.style.top = Math.max(0, Math.min(innerHeight - 40, ev.clientY - dy)) + 'px';
      };
      const up = () => { document.removeEventListener('mousemove', move); document.removeEventListener('mouseup', up); };
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
      e.preventDefault();
    });
  }

  // Listede yukarı kaydırılınca beliren "en alta in" düğmesi (listenin altında, ortada)
  function setupJumpButton(list, jump) {
    const update = () => {
      jump.style.display = list.scrollHeight - list.scrollTop - list.clientHeight > 120 ? 'flex' : 'none';
    };
    list.addEventListener('scroll', update);
    new MutationObserver(update).observe(list, { childList: true });
    // Kick'in sayfa stili tarayıcının yumuşak kaydırmasını bozabildiği için kaydırmayı kendimiz canlandırırız
    let anim = 0;
    const stop = () => { if (anim) { cancelAnimationFrame(anim); anim = 0; } };
    ['wheel', 'touchstart', 'mousedown'].forEach((ev) => list.addEventListener(ev, stop, { passive: true }));
    jump.onclick = () => {
      stop();
      const from = list.scrollTop;
      const t0 = performance.now();
      const dur = Math.min(700, 250 + (list.scrollHeight - from) / 6);
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3); // yavaşlayarak durur
        list.scrollTop = from + (list.scrollHeight - list.clientHeight - from) * e;
        anim = p < 1 ? requestAnimationFrame(step) : 0;
      };
      anim = requestAnimationFrame(step);
    };
  }

  function createPanel(x, y) {
    panel = createWindow('kch-panel', [
      '<div class="kch-head"><img class="kch-logo" alt=""><span class="kch-title"></span><span class="kch-count"></span>',
      '<button class="kch-exp" data-i18n-title="exportUserTip">', ICON.download, '</button>',
      '<button class="kch-del" data-i18n-title="deleteUserTip">', ICON.trash, '</button>',
      '<button class="kch-x" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-confirm"><span data-i18n="confirmDelete"></span>',
      '<button class="kch-yes" data-i18n="del"></button><button class="kch-no" data-i18n="cancel"></button></div>',
      '<input class="kch-search" data-i18n-ph="searchMsgs">',
      '<div class="kch-list"></div>',
      '<button type="button" class="kch-jump" data-i18n-title="jumpBottom">', ICON.down, '</button>',
    ]);
    setupJumpButton(panel.querySelector('.kch-list'), panel.querySelector('.kch-jump'));
    fillLogo(panel);

    panel.querySelector('.kch-x').onclick = closePanel;
    panel.querySelector('.kch-exp').onclick = () => exportUser(panel.dataset.slug, panel.dataset.user);

    // Silme onayı panelin içinde sorulur. Tarayıcının confirm() penceresi tam ekranda
    // görünmediği için sayfayı kilitliyordu.
    const confirmBar = panel.querySelector('.kch-confirm');
    panel.querySelector('.kch-del').onclick = () => {
      confirmBar.style.display = confirmBar.style.display === 'flex' ? 'none' : 'flex';
    };
    panel.querySelector('.kch-no').onclick = () => { confirmBar.style.display = 'none'; };
    panel.querySelector('.kch-yes').onclick = () => {
      const k = panel.dataset.user, s = panel.dataset.slug;
      delete load(s).users[k];
      scheduleSave(s);
      confirmBar.style.display = 'none';
      closeChain(true);
      renderPanel(k);
    };
    panel.querySelector('.kch-search').addEventListener('input', () => renderPanel(panel.dataset.user));
    enableDrag(panel.querySelector('.kch-head'));

    // Başlangıç konumu (kart bulunana kadar tıklanan yerin yanında)
    const w = Math.min(320, innerWidth - 16);
    let left = x + 14;
    if (left + w > innerWidth - 8) left = Math.max(8, x - w - 14);
    panel.style.left = left + 'px';
    panel.style.top = Math.max(8, Math.min(y - 40, innerHeight - 320)) + 'px';
  }

  function openPanel(name, x, y) {
    const key = ukey(name);
    const slug = channelSlug();

    // Başka bir kullanıcıya geçildiyse önceki kullanıcının zinciri kapanır
    if (panel && chainEl && (panel.dataset.user !== key || panel.dataset.slug !== slug)) closeChain(true);

    if (!panel) createPanel(x, y);

    panel.dataset.user = key;
    panel.dataset.slug = slug;
    panel.querySelector('.kch-search').value = '';
    panel.querySelector('.kch-confirm').style.display = 'none';
    panel.querySelector('.kch-list').dataset.init = '0';
    renderPanel(key);
    startFindingCard(name, x, y);
  }

  function closePanel() {
    if (!chainFav) closeChain(true);
    stopDocking();
    if (panel) { panel.remove(); panel = null; }
  }

  // =====================================================================
  // 10. YANIT ZİNCİRİ
  // =====================================================================
  function splitReply(r) {
    const i = r.indexOf(': ');
    if (i < 1) return null;
    return { who: r.slice(0, i), what: r.slice(i + 2) };
  }

  // Yanıtlanan mesajı, o kullanıcının kayıtlarında bulur (yanıttan önce yazılmış en yakın eşleşme)
  function pickOriginal(u, who, what, beforeTs, seen) {
    const truncated = what.length >= 300 - who.length - 3; // yanıt önizlemesi 300 karakterde kesilmiştir
    let best = null;
    for (let pass = 0; pass < 2 && !best; pass++) {
      if (pass === 1 && !truncated) break;
      for (const m of u.msgs) {
        if (seen.has(m) || m[0] > beforeTs + 5000) continue;
        const ok = pass === 0 ? m[1] === what : m[1].startsWith(what);
        if (ok && (!best || m[0] >= best[0])) best = m;
      }
    }
    return best;
  }

  // Yukarı: bu mesajın yanıtladığı mesajlar (eski -> yeni)
  function chainAncestors(data, entry, seen) {
    const up = [];
    let cur = entry;
    for (let guard = 0; cur[2] && guard < 25; guard++) {
      const p = splitReply(cur[2]);
      if (!p) break;
      const ou = getUser(data, ukey(p.who));
      const found = ou ? pickOriginal(ou, p.who, p.what, cur[0], seen) : null;
      if (!found) {
        up.push({ name: ou ? ou.name : p.who, color: ou && ou.color, text: p.what, missing: true });
        break;
      }
      seen.add(found);
      up.push({ name: ou.name, color: ou.color, text: found[1], ts: found[0] });
      cur = found;
    }
    return up.reverse();
  }

  // Aşağı: bu mesaja (ve ona gelen yanıtlara) yanıt verenler. Tek geçişte yanıt dizini çıkarılır.
  function chainDescendants(data, me, entry, seen) {
    const idx = new Map();
    Object.keys(data.users).forEach((k) => {
      const u = data.users[k];
      u.msgs.forEach((m) => {
        if (!m[2]) return;
        const rk = m[2].toLowerCase();
        let arr = idx.get(rk);
        if (!arr) idx.set(rk, (arr = []));
        arr.push({ u, m });
      });
    });
    const down = [];
    let frontier = [{ name: me.name, text: entry[1], ts: entry[0] }];
    for (let depth = 0; depth < 20 && frontier.length && down.length < 80; depth++) {
      const next = [];
      frontier.forEach((f) => {
        const rk = (f.name + ': ' + f.text).slice(0, 300).toLowerCase();
        (idx.get(rk) || []).forEach(({ u, m }) => {
          if (seen.has(m) || m[0] < f.ts - 2000) return;
          seen.add(m);
          down.push({ name: u.name, color: u.color, text: m[1], ts: m[0] });
          next.push({ name: u.name, text: m[1], ts: m[0] });
        });
      });
      frontier = next;
    }
    return down.sort((a, b) => a.ts - b.ts);
  }

  // Kayıtlı mesajlardan yanıt zincirini kurar: yukarı (yanıtladığı mesajlar) + kendisi + aşağı (ona gelen yanıtlar)
  function buildChain(data, me, entry) {
    const seen = new Set([entry]);
    const up = chainAncestors(data, entry, seen);
    const down = chainDescendants(data, me, entry, seen);
    return up.concat([{ name: me.name, color: me.color, text: entry[1], ts: entry[0], sel: true }], down);
  }

  function renderChain() {
    if (!chainEl || !chainSel || !chainCtx) return;
    const data = load(chainCtx.slug);
    const me = getUser(data, chainCtx.lk);
    if (!me || me.msgs.indexOf(chainSel) < 0) { closeChain(); return; } // kayıt silinmiş
    const items = buildChain(data, me, chainSel);
    const emotes = data.emotes || {};
    const list = chainEl.querySelector('.kch-clist');
    const first = list.dataset.init !== '1';
    const prevScroll = list.scrollTop;
    list.textContent = '';
    chainEl.querySelector('.kch-count').textContent = msgCount(items.length);

    const days = new Set(items.filter((it) => it.ts).map((it) => dayKey(it.ts)));
    const showDays = days.size > 1;
    const newDay = dayChangeDetector();
    let selEl = null;

    items.forEach((it) => {
      if (showDays && it.ts && newDay(it.ts)) list.appendChild(daySep(it.ts));
      const row = h('div', 'kch-citem' + (it.sel ? ' kch-sel' : '') + (it.missing ? ' kch-missing' : ''));
      if (it.ts) row.appendChild(timeEl(it.ts));
      const nick = h('span', 'kch-cnick', it.name);
      nick.style.color = it.color || '#efeff1';
      row.appendChild(nick);
      row.appendChild(document.createTextNode(': '));
      const tx = h('span', 'kch-ctext');
      appendRich(tx, it.text, emotes, false);
      row.appendChild(tx);
      if (it.missing) row.title = tr('chainMissing');
      list.appendChild(row);
      if (it.sel) selEl = row;
    });

    if (first) {
      list.dataset.init = '1';
      if (selEl) list.scrollTop = Math.max(0, selEl.offsetTop - (list.clientHeight - selEl.offsetHeight) / 2);
    } else {
      list.scrollTop = prevScroll;
    }
  }

  function scheduleChainRefresh() {
    if (!chainEl || chainTimer) return;
    chainTimer = setTimeout(() => { chainTimer = null; renderChain(); }, 600);
  }

  // Zincir penceresi panelin soluna, yer yoksa sağına, o da yoksa altına/üstüne konur
  function placeChain() {
    const anchor = chainFav ? favEl : panel;
    if (!chainEl || !anchor) return;
    const pr = anchor.getBoundingClientRect();
    const w = Math.min(300, innerWidth - 16);
    chainEl.style.width = w + 'px';
    chainEl.style.maxHeight = Math.min(CHAIN_MAX_HEIGHT, innerHeight - 16) + 'px';
    let left, top;
    if (pr.left - w - 8 >= 8) {
      left = pr.left - w - 8; top = pr.top;
    } else if (pr.right + 8 + w <= innerWidth - 8) {
      left = pr.right + 8; top = pr.top;
    } else {
      left = Math.max(8, Math.min(pr.left, innerWidth - w - 8));
      top = (innerHeight - pr.bottom - 8 >= 140) ? pr.bottom + 8 : Math.max(8, pr.top - 8 - chainEl.offsetHeight);
    }
    top = Math.max(8, Math.min(top, innerHeight - chainEl.offsetHeight - 8));
    chainEl.style.left = Math.round(left) + 'px';
    chainEl.style.top = Math.round(top) + 'px';
  }

  function closeChain(skipRender) {
    if (chainRaf) { cancelAnimationFrame(chainRaf); chainRaf = null; }
    if (chainTimer) { clearTimeout(chainTimer); chainTimer = null; }
    if (chainEl) { chainEl.remove(); chainEl = null; }
    const had = chainSel;
    chainSel = null;
    chainCtx = null;
    chainFav = false;
    if (had && !skipRender) renderOpenLists(); // seçim vurgusu kalksın
  }

  function createChainWindow() {
    chainEl = createWindow('kch-chain', [
      '<div class="kch-head">', ICON.chat,
      '<span class="kch-title kch-plain" data-i18n="chainTitle"></span><span class="kch-count"></span>',
      '<button class="kch-cx" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-clist"></div>',
    ]);
    chainEl.querySelector('.kch-cx').onclick = () => closeChain();
    const loop = () => {
      if (!chainEl) return;
      placeChain();
      chainRaf = requestAnimationFrame(loop);
    };
    loop();
  }

  function toggleChain(slug, lk, entry, fromFav) {
    if (chainSel === entry) { closeChain(); return; }
    chainFav = !!fromFav;
    chainSel = entry;
    chainCtx = { slug, lk };
    if (!chainEl) createChainWindow();
    chainEl.querySelector('.kch-clist').dataset.init = '';
    renderChain();
    renderOpenLists(); // seçili satırı vurgula
  }

  // =====================================================================
  // 11. FAVORİLER
  // =====================================================================
  const favIndex = (data, key, ts) => data.favs.findIndex((f) => f.k === key && f.ts === ts);

  // Favori sayıları kanal bazında bir dizinde tutulur; böylece tüm kanalların verisini okumadan kanal listesi çizilir.
  // Dizin yoksa (ilk kullanım) depolamadaki tüm kanallar bir kereliğine taranır.
  let favIdx = null;
  function getFavIdx() {
    if (favIdx) return favIdx;
    const m = readMap(FAVIDX_KEY);
    if (!Object.keys(m).length) {
      try {
        GM_listValues().forEach((k) => {
          if (k.indexOf(STORAGE_PREFIX) !== 0) return;
          const d = GM_getValue(k, null);
          if (d && Array.isArray(d.favs) && d.favs.length) m[k.slice(STORAGE_PREFIX.length)] = d.favs.length;
        });
        writeMap(FAVIDX_KEY, m);
      } catch (e) { /* GM_listValues yoksa sadece açık kanal listelenir */ }
    }
    favIdx = m;
    return m;
  }
  function setFavCount(slug, n) {
    const m = getFavIdx();
    if (n > 0) m[slug] = n; else delete m[slug];
    writeMap(FAVIDX_KEY, m);
  }

  function toggleFav(slug, key, m) {
    const data = load(slug);
    const i = favIndex(data, key, m[0]);
    if (i >= 0) data.favs.splice(i, 1);
    else {
      const u = getUser(data, key);
      data.favs.push({ k: key, n: u ? u.name : key, ts: m[0], t: m[1], r: m[2] || '', at: Date.now() });
    }
    setFavCount(slug, data.favs.length);
    scheduleSave(slug);
    if (favEl) renderFavs();
    return i < 0; // eklendiyse true
  }

  // Favorisi olan kanallar: açık olan kanal en üstte, sonra favori sayısına göre
  function favChannels() {
    const m = Object.assign({}, getFavIdx());
    const cur = channelSlug();
    if (cur) { const n = load(cur).favs.length; if (n) m[cur] = n; else delete m[cur]; }
    return Object.keys(m).map((slug) => ({ slug, count: m[slug] }))
      .sort((a, b) => (b.slug === cur) - (a.slug === cur) || b.count - a.count || a.slug.localeCompare(b.slug));
  }

  function renderFavs() {
    if (!favEl) return;
    const chans = favChannels();
    let slug = favEl.dataset.slug;
    if (!chans.some((c) => c.slug === slug)) slug = chans.length ? chans[0].slug : channelSlug();
    if (favEl.dataset.slug !== slug) { if (chainFav) closeChain(true); favEl.dataset.slug = slug; }

    // Sol: favorisi olan kanallar
    const body = favEl.querySelector('.kch-fbody');
    body.classList.toggle('kch-nochan', !chans.length);
    const chanBox = favEl.querySelector('.kch-fchans');
    chanBox.textContent = '';
    chans.forEach((c) => {
      const b = h('button', 'kch-fchan' + (c.slug === slug ? ' kch-cur' : ''));
      b.type = 'button';
      b.appendChild(h('b', '', c.slug));
      b.appendChild(h('small', '', msgCount(c.count)));
      b.onclick = () => {
        if (favEl.dataset.slug === c.slug) return;
        if (chainFav) closeChain(true);
        favEl.dataset.slug = c.slug;
        renderFavs();
      };
      chanBox.appendChild(b);
    });

    // Sağ: seçili kanalın favori mesajları
    const data = load(slug);
    if (data.favs.length !== (getFavIdx()[slug] || 0)) setFavCount(slug, data.favs.length); // dizin eskidiyse düzelt
    const list = favEl.querySelector('.kch-list');
    favEl.querySelector('.kch-count').textContent = msgCount(data.favs.length);
    list.textContent = '';
    if (!data.favs.length) {
      emptyState(list, tr('favEmpty'));
      return;
    }
    const emotes = data.emotes || {};
    data.favs.slice().sort((a, b) => b.at - a.at).forEach((f) => {
      const u = getUser(data, f.k);
      const row = h('div', 'kch-fav');
      // Zincir, kullanıcının kayıtlı mesajı üzerinden kurulur; kayıt silinmişse zincir açılamaz
      const entry = f.r && u ? u.msgs.find((m) => m[0] === f.ts && m[1] === f.t) : null;
      if (entry) bindChainClick(row, slug, f.k, entry, true);
      if (f.r) row.appendChild(replyPreview(f.r, emotes));
      const who = h('span', 'kch-fwho', (u && u.name) || f.n);
      who.style.color = (u && u.color) || '#efeff1';
      row.appendChild(who);
      row.appendChild(h('span', 'kch-time', fmtDate(f.ts) + ' ' + fmtTime(f.ts)));
      row.appendChild(document.createElement('br'));
      appendRich(row, f.t, emotes, false);
      const st = starBtn(slug, f.k, [f.ts, f.t, f.r], true);
      st.onclick = (e) => { e.stopPropagation(); toggleFav(slug, f.k, [f.ts, f.t, f.r]); renderPanelIfOpen(); };
      row.appendChild(st);
      row.appendChild(copyBtn(f.t));
      list.appendChild(row);
    });
  }

  function closeFavs() {
    if (!favEl) return;
    if (chainFav) closeChain(true);
    favEl.remove();
    favEl = null;
    document.removeEventListener('pointerdown', onFavsOutsidePointer, true);
  }
  // Pencere dışına tıklanınca kapatır (skipEl: tıklaması "dışarı" sayılmayacak başka bir öğe, örn. rehber ya da zincir penceresi)
  function closeOnOutside(e, el, close, skipEl) {
    if (el && e.target instanceof Node && !el.contains(e.target) && !(skipEl && skipEl.contains(e.target))) close();
  }
  function onFavsOutsidePointer(e) { closeOnOutside(e, favEl, closeFavs, chainEl); }

  // Kontrol penceresinin kapladığı yere (rect) yerleşir: up ise alt kenarı, değilse üst kenarı hizalanır
  function placeBeside(win, rect, up, width) {
    const w = Math.min(width, innerWidth - 16);
    win.style.left = Math.round(Math.max(8, Math.min(rect.left, innerWidth - w - 8))) + 'px';
    if (up) {
      win.style.bottom = Math.round(innerHeight - rect.bottom) + 'px';
      win.style.maxHeight = Math.max(160, Math.min(360, rect.bottom - 14)) + 'px';
    } else {
      win.style.top = Math.round(rect.top) + 'px';
      win.style.maxHeight = Math.max(160, Math.min(360, innerHeight - rect.top - 8)) + 'px';
    }
  }

  // Kontrol penceresinin bulunduğu yerde açılır (kontrol penceresi kapanır)
  function openFavs(rect, up) {
    closeFavs();
    favEl = createWindow('kch-favs', [
      '<div class="kch-head"><button class="kch-x kch-back" data-i18n-title="back">', ICON.back, '</button>', ICON.starOn,
      '<span class="kch-title kch-plain" data-i18n="favTitle"></span><span class="kch-count"></span>',
      '<button class="kch-x kch-close" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-fbody"><div class="kch-fchans"></div><div class="kch-list"></div></div>',
    ], 'kch-anim-' + (up ? 'up' : 'down'));
    favEl.dataset.slug = channelSlug();
    favEl.querySelector('.kch-back').onclick = backToMenu;
    favEl.querySelector('.kch-close').onclick = closeFavs;
    placeBeside(favEl, rect, up, 540);
    renderFavs();
    document.addEventListener('pointerdown', onFavsOutsidePointer, true);
  }

  // ---- Dil penceresi (favoriler gibi kontrol penceresinin yerinde açılır; seçince kapanır) ----
  // ---- Ayarlar penceresi: güncelleme kontrolü, yedekleme, dil, tur, sürüm notları
  let setEl = null;
  let fromSettingsRet = null; // Ayarlar'dan açılan pencerede geri → Ayarlar (konum burada saklanır)
  function closeSettings() {
    if (!setEl) return;
    setEl.remove();
    setEl = null;
    document.removeEventListener('pointerdown', onSetOutsidePointer, true);
  }
  function onSetOutsidePointer(e) { closeOnOutside(e, setEl, closeSettings, introEl); }
  const vnum = (v) => String(v).split('.').map((x) => parseInt(x, 10) || 0);
  const newerVer = (a, b) => { const x = vnum(a), y = vnum(b); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
  // ---- Reklam engelleme (DENEYSEL): oynatıcının ana liste isteğindeki token, Kick'in genel API'sinin verdiği reklamsız
  // (aws:ads-opt-out=true) token ile değiştirilir; sunucu yayına hiç reklam dikmez. Oynatıcı işçisi (Web Worker) kancalanır.
  const ADBLOCK_KEY = 'kch_adblock';
  let adOn = false;
  try { adOn = !!GM_getValue(ADBLOCK_KEY, false); } catch (e) { /* yoksay */ }
  const AD_CAN = typeof unsafeWindow !== 'undefined' && typeof GM_xmlhttpRequest === 'function';
  const adStat = { workers: 0, wtot: 0, err: '', log: [], swaps: 0, swapWhy: '', ad: false, adAt: 0, adLists: 0 };
  const AD_PID = Math.random().toString(36).slice(2, 10); // bu sekmeye özel kanal adı: başka sekmelerin işçileriyle karışmaz
  // Tanı günlüğü: konsolda `__kchAdLog` yazarak okunur (oluşturulan işçilerin türü, boyutu, sarılıp sarılmadığı, ilk karakterleri)
  function adLog(o) {
    adStat.log.push(o);
    if (adStat.log.length > 12) adStat.log.shift();
    try { unsafeWindow.__kchAdLog = JSON.stringify(adStat.log); } catch (e) { /* yoksay */ }
  }
  const AD_WK_RE = /live-video|amazon-ivs/i; // yalnız oynatıcı (IVS) işçisi sarılır; sitenin kendi işçilerine dokunulmaz
  let adHooked = false, adBc = null;
  const adState = () => (adStat.swapWhy === 'ok' ? tr('adOk') : adStat.swapWhy ? tr('adNo') + ' (' + adStat.swapWhy + ')' : tr('adWait'));
  const adWorkLine = () => tr('adWorkers', { w: adStat.workers + '/' + adStat.wtot }) + ' · ' + tr('adClean', { s: adState() }) + (adStat.adLists ? ' · ' + tr('adLists', { n: adStat.adLists }) : '') + (adStat.err ? ' · ' + adStat.err : '');
  const adShown = () => adStat.ad && Date.now() - adStat.adAt < 15000; // son 15 sn içinde reklamlı liste geldi
  function adUpdateStat() {
    const el = adEl && adEl.querySelector('.kch-adstat');
    if (el) el.textContent = adWorkLine();
    adHudRender();
  }
  // Yayının sağ üst köşesinde şeffaf durum yazısı (panel açık tutulmadan durumu görmek için)
  const ADHUD_KEY = 'kch_adhud';
  let adHud = false, hudEl = null, hudTimer = 0;
  try { adHud = !!GM_getValue(ADHUD_KEY, false); } catch (e) { /* yoksay */ }
  function adHudBtnOff() { try { document.documentElement.style.removeProperty('--kch-hudb'); } catch (e) { /* yoksay */ } }
  function adHudPlace() {
    if (!hudEl) return;
    try {
      const host = getHost();
      if (hudEl.parentElement !== host) host.appendChild(hudEl);
      const v = document.getElementById('video-player');
      const r = v && v.getBoundingClientRect();
      if (!r || r.width < 50) { hudEl.style.display = 'none'; adHudBtnOff(); return; }
      hudEl.style.display = '';
      hudEl.style.top = Math.round(Math.max(r.top, 0) + 8) + 'px';
      hudEl.style.right = Math.round(Math.max(innerWidth - r.right, 0) + 8) + 'px';
      document.documentElement.style.setProperty('--kch-hudb', Math.round(hudEl.getBoundingClientRect().bottom + 8) + 'px'); // sağ üstteki "Chat'i göster" düğmesi bilgi yazısının altına kayar
      hudEl.classList.toggle('kch-hot', adShown() || (adOn && !!adStat.swapWhy && adStat.swapWhy !== 'ok')); // turuncu: reklam görüldü ya da reklamsız kaynak alınamadı
    } catch (e) { /* yoksay */ }
  }
  function adHudRender() {
    try {
      if (!document.body) return; // document-start'ta henüz gövde yok
      if (!adHud || !AD_CAN) {
        if (hudEl) { hudEl.remove(); hudEl = null; }
        adHudBtnOff();
        if (hudTimer) { clearInterval(hudTimer); hudTimer = 0; window.removeEventListener('resize', adHudPlace); }
        return;
      }
      if (!hudEl) {
        hudEl = document.createElement('div');
        hudEl.className = 'kch-adhud';
        hudTimer = setInterval(adHudRender, 1000);
        window.addEventListener('resize', adHudPlace);
      }
      const txt = tr(adOn ? 'adHudOn' : 'adHudOff') + (adShown() ? ' · ' + tr('adHudAd') : '') + '\n' + adWorkLine();
      if (hudEl.textContent !== txt) hudEl.textContent = txt;
      adHudPlace();
    } catch (e) { /* yoksay */ }
  }
  // Web Worker içinde çalışacak kanca (metin olarak işçiye eklenir)
  function adWorkerMain(on0, base, chan) {
    let on = on0, bc = null, clean = null, cleanAt = 0;
    const waiters = [];
    try {
      bc = new BroadcastChannel(chan || 'kch-ad');
      bc.onmessage = (e) => {
        const d = e.data;
        if (!d) return;
        if (d.t === 'cfg') on = !!d.on;
        else if (d.t === 'tok') { clean = d.url || null; cleanAt = Date.now(); waiters.splice(0).forEach((f) => f(d)); }
      };
    } catch (e) { /* yoksay */ }
    try { self.addEventListener('error', (ev) => { if (bc) bc.postMessage({ t: 'err', m: String((ev && ev.message) || 'error').slice(0, 70) }); }); } catch (e) { /* yoksay */ }
    // Sarılan işçi blob'dan çalışır: göreli adresler çözülemez. base verilmişse adresler özgün işçi adresine göre çözülür.
    const abs = (u) => { try { if (typeof u === 'string') return /^[a-z][a-z0-9+.-]*:/i.test(u) ? u : new URL(u, base).href; if (typeof URL !== 'undefined' && u instanceof URL) return u; } catch (e) { /* yoksay */ } return u; };
    if (base) {
      try { Object.defineProperty(self, 'location', { configurable: true, value: new URL(base) }); } catch (e) { /* yoksay */ }
      const ois = self.importScripts;
      if (ois) self.importScripts = function () { return ois.apply(self, Array.prototype.map.call(arguments, abs)); };
    }
    // Sayfa API'yi çağırıp token'ı iletir; olmazsa ya da istek başarısızsa özgün istek aynen yapılır.
    const MASTER_RE = /playback\.live-video\.net\/api\/video\/v1\/[^?#]+\.m3u8/i;
    const sameP = (x, y) => { try { return new URL(x).pathname === new URL(y).pathname; } catch (e) { return false; } };
    const swapTok = (u, cu) => { try { const x = new URL(u), t = new URL(cu).searchParams.get('token'); if (!t || !x.searchParams.has('token')) return null; x.searchParams.set('token', t); return x.href; } catch (e) { return null; } };
    const note = (why, ok) => { try { if (bc) bc.postMessage({ t: 'swap', ok: ok, why: why }); } catch (e) { /* yoksay */ } };
    const getClean = (u) => new Promise((res) => {
      if (clean && Date.now() - cleanAt < 60000 && sameP(clean, u)) { res({ url: clean }); return; }
      let tm = 0;
      const drop = (f) => { const i = waiters.indexOf(f); if (i >= 0) waiters.splice(i, 1); };
      const cb = (d) => { clearTimeout(tm); res(d && d.url ? d : { url: null, why: (d && d.why) || 'nourl' }); };
      tm = setTimeout(() => { drop(cb); res({ url: null, why: 'timeout' }); }, 3000);
      waiters.push(cb);
      try { bc.postMessage({ t: 'need' }); } catch (e) { clearTimeout(tm); drop(cb); res({ url: null, why: 'nobc' }); }
    });
    // Salt okunur reklam sayacı: liste kopyasındaki "live" olmayan #EXTINF etiketlerini sayar, listeyi değiştirmez
    const scan = (txt) => {
      try {
        if (typeof txt !== 'string' || txt.indexOf('#EXTM3U') !== 0) return;
        let n = 0;
        txt.split('\n').forEach((l) => { const m = /^#EXTINF:[\d.]+,(.*)$/.exec(l.replace(/\r$/, '')); if (m && m[1].trim() && m[1].trim().toLowerCase() !== 'live') n++; });
        if (bc) bc.postMessage({ t: 'ads', n: n });
      } catch (e) { /* yoksay */ }
    };
    const of = self.fetch;
    if (of) {
      self.fetch = function () {
        const a = arguments;
        if (base) { try { a[0] = abs(a[0]); } catch (e) { /* yoksay */ } }
        let u = '';
        try { u = String((a[0] && a[0].url) || a[0]); } catch (e) { return of.apply(this, a); }
        if (on && bc && MASTER_RE.test(u)) {
          const th = this, orig = Array.prototype.slice.call(a);
          const isStr = typeof orig[0] === 'string' || (typeof URL !== 'undefined' && orig[0] instanceof URL);
          return getClean(u).then((d) => {
            if (!d.url) { note(d.why || 'none', false); return of.apply(th, orig); }
            if (!sameP(d.url, u)) { note('path', false); return of.apply(th, orig); }
            const nu = swapTok(u, d.url);
            if (!nu) { note('notoken', false); return of.apply(th, orig); }
            const a2 = orig.slice();
            try { a2[0] = isStr ? nu : new Request(nu, orig[0]); } catch (e) { note('req', false); return of.apply(th, orig); }
            return of.apply(th, a2).then((res) => {
              if (res && res.ok) { note('ok', true); return res; }
              note('http' + (res && res.status), false);
              return of.apply(th, orig);
            }, () => { note('net', false); return of.apply(th, orig); });
          });
        }
        if (!/m3u8/i.test(u)) return of.apply(this, a);
        return of.apply(this, a).then((res) => { try { res.clone().text().then(scan, () => {}); } catch (e) { /* yoksay */ } return res; });
      };
    }
    if (self.XMLHttpRequest) {
      const oOpen = XMLHttpRequest.prototype.open;
      XMLHttpRequest.prototype.open = function () {
        const ar = Array.prototype.slice.call(arguments);
        if (base) ar[1] = abs(ar[1]);
        try { if (/m3u8/i.test(String(ar[1]))) this.addEventListener('load', () => { try { scan(this.responseText); } catch (e) { /* yoksay */ } }); } catch (e) { /* yoksay */ }
        return oOpen.apply(this, ar);
      };
    }
  }
  // İşçi reklamsız token ister: Kick'in genel API'sinden (aws:ads-opt-out=true) playback_url alınıp işçiye iletilir
  function adCleanReply() {
    const send = (url, why) => { try { if (adBc) adBc.postMessage({ t: 'tok', url: url, why: why }); } catch (e) { /* yoksay */ } };
    const slug = location.pathname.split('/')[1] || '';
    if (!slug) { send(null, 'noslug'); return; }
    try {
      unsafeWindow.fetch('/api/v2/channels/' + encodeURIComponent(slug), { credentials: 'include' }).then((r) => r.json()).then((j) => {
        const u = j && j.playback_url;
        if (typeof u === 'string' && /^https:\/\/[^/]*\.live-video\.net\//i.test(u)) send(u); else send(null, 'api-nourl');
      }).catch(() => send(null, 'api-fail'));
    } catch (e) { send(null, 'api-err'); }
  }
  function adInstall() {
    if (adHooked || !AD_CAN) return;
    adHooked = true;
    const uw = unsafeWindow;
    try { // işçilerden gelen bildirimler
      const bc = new BroadcastChannel('kch-ad-' + AD_PID);
      adBc = bc;
      bc.onmessage = (e) => {
        const d = e.data;
        if (!d) return;
        if (d.t === 'need') adCleanReply();
        else if (d.t === 'swap') { if (d.ok) adStat.swaps++; adStat.swapWhy = d.why || ''; adUpdateStat(); }
        else if (d.t === 'err') { adStat.err = d.m; adUpdateStat(); }
        else if (d.t === 'ads') { adStat.ad = d.n > 0; adStat.adAt = Date.now(); if (d.n > 0) adStat.adLists++; adUpdateStat(); }
      };
    } catch (e) { /* yoksay */ }
    try { // Web Worker kancası: işçi açılırken önüne kanca kodunu ekle
      const W = uw.Worker;
      const mkPre = (base) => 'try{(' + adWorkerMain.toString() + ')(true,' + JSON.stringify(base || null) + ',' + JSON.stringify('kch-ad-' + AD_PID) + ')}catch(e){}\n';
      const KW = function (url, opts) {
        let u = url, wrapped = false;
        try {
          if (opts && opts.type === 'module') adLog({ k: 'module', w: false });
          else {
            adStat.wtot++;
            const sUrl = String(url);
            let code = null, kind = 'http', head = sUrl.slice(0, 90), size = 0;
            if (sUrl.indexOf('blob:') === 0) { // blob adresi hemen iptal edilebilir: içeriği şimdi okuyup yeni blob'a koy
              kind = 'blob';
              const x = new uw.XMLHttpRequest();
              x.open('GET', sUrl, false);
              x.send();
              const src = String(x.responseText);
              size = src.length; head = src.slice(0, 120);
              if (AD_WK_RE.test(src)) code = mkPre(null) + src;
            } else {
              const abs = new URL(sUrl, uw.location.href).href;
              head = abs.slice(0, 90);
              if (AD_WK_RE.test(abs)) code = mkPre(abs) + 'importScripts(' + JSON.stringify(abs) + ');';
            }
            adLog({ k: kind, n: size, w: !!code, h: head });
            if (code) { u = uw.URL.createObjectURL(new uw.Blob([code], { type: 'text/javascript' })); adStat.workers++; wrapped = true; }
            adUpdateStat();
          }
        } catch (e) { u = url; }
        const w = new W(u, opts);
        if (wrapped) { setTimeout(() => { try { uw.URL.revokeObjectURL(u); } catch (e) { /* yoksay */ } }, 10000); } // işçi çoktan başladı: geçici blob adresi serbest bırakılır
        if (wrapped) { try { w.addEventListener('error', (ev) => { adStat.err = 'W: ' + String((ev && (ev.message || ev.filename)) || 'error').slice(0, 60); adLog({ k: 'err', m: adStat.err }); adUpdateStat(); }); } catch (e) { /* yoksay */ } }
        return w;
      };
      KW.prototype = W.prototype;
      uw.Worker = KW;
    } catch (e) { /* yoksay */ }
  }
  function setAdblock(on) {
    adOn = on;
    try { GM_setValue(ADBLOCK_KEY, on); } catch (e) { /* yoksay */ }
    if (on) adInstall();
    adHudRender();
    try { if (adBc) adBc.postMessage({ t: 'cfg', on: on }); } catch (e) { /* yoksay */ }
  }
  if (adOn) adInstall();
  if (adHud) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', adHudRender, { once: true }); else adHudRender(); }

  // Reklam engelleyici penceresi (Ayarlar'dan açılır): anahtar, kısa not, durum ve yayında durum gösterme anahtarı
  function closeAdWindow() {
    if (!adEl) return;
    adEl.remove();
    adEl = null;
    document.removeEventListener('pointerdown', onAdOutsidePointer, true);
  }
  function onAdOutsidePointer(e) { closeOnOutside(e, adEl, closeAdWindow, introEl); }
  function openAdWindow(rect, up) {
    closeAdWindow();
    const sw = (cls) => '<button type="button" class="kch-switch ' + cls + '" role="switch" aria-checked="false"><i class="kch-knob"></i><b></b></button>';
    adEl = createWindow('kch-adwin', [
      '<div class="kch-head"><button class="kch-x kch-back" data-i18n-title="back">', ICON.back, '</button>', ICON.shield,
      '<span class="kch-title kch-plain" data-i18n="adBlock"></span>',
      '<button class="kch-x kch-close" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-setbody">',
      '<div class="kch-trow"><span data-i18n="adBlock"></span>', sw('kch-sw-ad'), '</div>',
      '<div class="kch-seglabel" data-i18n="adNote"></div>',
      '<div class="kch-trow kch-cbrow"><button type="button" class="kch-cb kch-cb-adhud" role="checkbox" aria-checked="false"></button><span data-i18n="adHud"></span></div>',
      '</div>',
    ], 'kch-anim-' + (up ? 'up' : 'down'));
    adEl.querySelector('.kch-back').onclick = backToMenu;
    adEl.querySelector('.kch-close').onclick = closeAdWindow;
    placeBeside(adEl, rect, up, 200);
    const paint = (el, on) => { el.classList.toggle('kch-off', !on); el.setAttribute('aria-checked', on ? 'true' : 'false'); el.querySelector('b').textContent = tr(on ? 'switchOn' : 'switchOff'); };
    const asw = adEl.querySelector('.kch-sw-ad'), hcb = adEl.querySelector('.kch-cb-adhud'), crow = adEl.querySelector('.kch-cbrow');
    const paintC = () => hcb.setAttribute('aria-checked', adHud ? 'true' : 'false');
    paint(asw, adOn); paintC();
    asw.onclick = () => { setAdblock(!adOn); paint(asw, adOn); };
    hcb.onclick = () => { adHud = !adHud; try { GM_setValue(ADHUD_KEY, adHud); } catch (e) { /* yoksay */ } paintC(); adHudRender(); };
    crow.style.cursor = 'pointer';
    crow.onclick = (e) => { if (!e.target.closest('.kch-cb')) hcb.click(); }; // yazıya tıklayınca da kutucuk değişir
    adUpdateStat();
    document.addEventListener('pointerdown', onAdOutsidePointer, true);
  }

  // Kur'a basılınca açılan Tampermonkey sekmesinden bu sekmeye dönülünce sayfa yenilenir (yeni sürüm yüklensin)
  let updArmed = false;
  function armUpdateReload() {
    if (updArmed) return;
    updArmed = true;
    let wasHidden = document.hidden;
    const f = () => {
      if (document.hidden) { wasHidden = true; return; }
      if (!wasHidden) return;
      document.removeEventListener('visibilitychange', f);
      updArmed = false;
      setTimeout(() => location.reload(), 1200);
    };
    document.addEventListener('visibilitychange', f);
  }
  function openSettingsWindow(rect, up) {
    closeSettings();
    fromSettingsRet = null;
    const canUpd = typeof GM_xmlhttpRequest === 'function';
    setEl = createWindow('kch-settings', [
      '<div class="kch-head"><button class="kch-x kch-back" data-i18n-title="back">', ICON.back, '</button>', ICON.gear,
      '<span class="kch-title kch-plain" data-i18n="menuSettings"></span>',
      '<button class="kch-x kch-close" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-setbody">',
      canUpd ? '<button type="button" class="kch-menu-btn kch-s-upd"><span class="kch-updtxt" data-i18n="updCheck"></span><span class="kch-mi-ico">' + ICON.refresh + '</span></button>' : '',
      '<button type="button" class="kch-menu-btn kch-s-bak"><span data-i18n="backupTitle"></span><span class="kch-mi-ico">', ICON.backup, '</span></button>',
      '<button type="button" class="kch-menu-btn kch-s-lang"><span data-i18n="menuLang"></span><span class="kch-mi-ico">', ICON.globe, '</span></button>',
      '<button type="button" class="kch-menu-btn kch-s-tour"><span data-i18n="introHelp"></span><span class="kch-mi-ico">', ICON.help, '</span></button>',
      '</div>',
    ], 'kch-anim-' + (up ? 'up' : 'down'));
    setEl.querySelector('.kch-back').onclick = backToMenu;
    setEl.querySelector('.kch-close').onclick = closeSettings;
    placeBeside(setEl, rect, up, 260);
    const from = (open) => () => {
      const r = setEl.getBoundingClientRect();
      const u = setEl.classList.contains('kch-anim-up');
      closeSettings();
      open(r, u);
      fromSettingsRet = { r, u };
    };
    setEl.querySelector('.kch-s-bak').onclick = from(openBackupWindow);
    setEl.querySelector('.kch-s-lang').onclick = from(openLangWindow);
    setEl.querySelector('.kch-s-tour').onclick = () => { closeSettings(); openIntro(); };
    const ub = setEl.querySelector('.kch-s-upd');
    if (ub) {
      const txt = ub.querySelector('.kch-updtxt');
      let found = false;
      const say = (k, vars, green) => { txt.removeAttribute('data-i18n'); txt.textContent = tr(k, vars); txt.style.color = green ? '#53fc18' : ''; };
      ub.onclick = () => {
        if (found) {
          if (typeof GM_openInTab === 'function') { try { GM_openInTab(UPDATE_URL, { active: true, insert: true, setParent: true }); } catch (e) { window.open(UPDATE_URL, '_blank'); } }
          else window.open(UPDATE_URL, '_blank');
          say('updWait'); armUpdateReload(); return;
        }
        say('updChecking');
        gReq({ method: 'GET', url: UPDATE_URL + '?t=' + Date.now(), headers: { 'Cache-Control': 'no-cache' } }, (r) => {
          const m = /@version\s+([\d.]+)/.exec(String(r.responseText || ''));
          if (!m) { say('updFail'); return; }
          if (newerVer(m[1], scriptVersion())) { found = true; say('updNew', { v: m[1] }, true); } else say('updLatest');
        }, () => say('updFail'));
      };
    }
    document.addEventListener('pointerdown', onSetOutsidePointer, true);
  }

  function closeLangWindow() {
    if (!langEl) return;
    langEl.remove();
    langEl = null;
    document.removeEventListener('pointerdown', onLangOutsidePointer, true);
  }
  function onLangOutsidePointer(e) { closeOnOutside(e, langEl, closeLangWindow); }

  function renderLangList() {
    if (!langEl) return;
    const box = langEl.querySelector('.kch-list');
    box.textContent = '';
    Object.keys(LANGS).sort((a, b) => (b === lang) - (a === lang)).forEach((code) => {
      const b = h('button', 'kch-uitem' + (code === lang ? ' kch-cur' : ''));
      b.type = 'button';
      const fr = h('span', 'kch-flrow');
      fr.appendChild(flagEl(code));
      fr.appendChild(document.createTextNode(LANGS[code]));
      b.appendChild(fr);
      b.appendChild(h('span', 'kch-ucount', code === lang ? '✓' : ''));
      b.onclick = () => { setLanguage(code); closeLangWindow(); };
      box.appendChild(b);
    });
  }

  function openLangWindow(rect, up) {
    closeLangWindow();
    langEl = createWindow('kch-langs', [
      '<div class="kch-head"><button class="kch-x kch-back" data-i18n-title="back">', ICON.back, '</button>', ICON.globe,
      '<span class="kch-title kch-plain" data-i18n="menuLang"></span>',
      '<button class="kch-x kch-close" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-list"></div>',
    ], 'kch-anim-' + (up ? 'up' : 'down'));
    langEl.querySelector('.kch-back').onclick = backToMenu;
    langEl.querySelector('.kch-close').onclick = closeLangWindow;
    placeBeside(langEl, rect, up, 220);
    renderLangList();
    document.addEventListener('pointerdown', onLangOutsidePointer, true);
  }

  // ---- Tur: paneli gezdirip düğmeleri oklarla gösterir (ilk kurulumda bir kez; başlıktaki ? ile tekrar) ----
  let introSeen = false;
  try { introSeen = !!GM_getValue(INTRO_KEY, false); } catch (e) { /* yoksay */ }

  const tourBtn = () => document.getElementById(playerMode ? PLAYER_BTN_ID : NAV_BTN_ID) ||
    document.getElementById(playerMode ? NAV_BTN_ID : PLAYER_BTN_ID);
  const tourRow = (i) => () => ctrlEl && ctrlEl.querySelectorAll('.kch-trow')[i];
  const tourSel = (q) => () => ctrlEl && ctrlEl.querySelector(q);
  // ctrl: kontrol penceresi açık olmalı; tab: o sekme seçili olmalı; get: vurgulanacak öğe (yoksa ekranın ortasında anlatılır)
  const paneSel = (q) => () => ctrlEl && ctrlEl.querySelector('.kch-tabpane[data-pane="fs"] ' + q);
  const TOUR = [
    { title: () => 'KickChatFeatures', body: 'tourB0', closeCtrl: true, first: true },
    { title: () => 'KickChatFeatures', body: 'tourB1', get: tourBtn, closeCtrl: true },
    { title: () => tr('tabHistory') + ' / ' + tr('tabFullscreen'), body: 'tourB2', ctrl: true, tab: 'history', get: tourSel('.kch-tabseg') },
    { title: () => tr('tourT3'), body: 'tourB3', ctrl: true, tab: 'history', get: tourRow(0) },
    { title: () => tr('recordAll'), body: 'tourB4', hint: 'tourH4', ctrl: true, tab: 'history', get: tourRow(1) },
    { title: () => tr('downloadChannel'), body: 'tourB5', ctrl: true, tab: 'history', get: tourSel('.kch-m-dl') },
    { title: () => tr('favTitle'), body: 'tourB6', ctrl: true, tab: 'history', get: tourSel('.kch-m-fav') },
    { title: () => tr('menuFind'), body: 'tourB7', ctrl: true, tab: 'history', get: tourSel('.kch-m-find') },
    { title: () => tr('fsMode'), body: 'tourB11', ctrl: true, tab: 'fs', get: paneSel('.kch-seg') },
    { title: () => tr('fsColumn'), body: 'tourB12', ctrl: true, tab: 'fs', mode: 'column', get: paneSel('.kch-seg .kch-segbtn[data-fsmode="column"]') },
    { title: () => tr('fsColSettings'), body: 'tourB8', ctrl: true, tab: 'fs', mode: 'column', get: tourSel('.kch-m-fs') },
    { title: () => tr('fsPopup'), body: 'tourB13', ctrl: true, tab: 'fs', mode: 'popup', get: paneSel('.kch-seg .kch-segbtn[data-fsmode="popup"]') },
    { title: () => tr('fsPopSettings'), body: 'tourB17', ctrl: true, tab: 'fs', mode: 'popup', get: tourSel('.kch-m-fs') },
    ...(TRANS_CAN ? [
      { title: () => tr('transOn'), body: 'tourTr1', ctrl: true, tab: 'trans', get: tourSel('.kch-tabpane[data-pane="trans"] .kch-trow') },
      { title: () => tr('transCustom'), body: 'tourTr2', ctrl: true, tab: 'trans', get: tourSel('.kch-tabpane[data-pane="trans"] .kch-cbrow') },
      { title: () => tr('transSkip'), body: 'tourTr3', ctrl: true, tab: 'trans', get: tourSel('.kch-tabpane[data-pane="trans"] .kch-transin:not(.kch-deeplkey)') },
      { title: () => tr('transEngine'), body: 'tourTr4', ctrl: true, tab: 'trans', get: tourSel('.kch-tabpane[data-pane="trans"] .kch-engwrap') },
    ] : []),
    ...(AD_CAN ? [
      { title: () => tr('adBlock'), body: 'tourAd', ctrl: true, get: tourSel('.kch-hshield') },
    ] : []),
    // Ayarlar penceresi tur sırasında kendiliğinden açılır; içindekiler tanıtılır, en sonda yedekleme gösterilir
    { title: () => tr('menuSettings'), body: 'tourBSet', ctrl: true, get: tourSel('.kch-hset') }, // önce düğme gösterilir, sonraki adımda pencere açılır
    ...(typeof GM_xmlhttpRequest === 'function' ? [
      { title: () => tr('updCheck'), body: 'tourSUpd', win: 'set', get: () => setEl && setEl.querySelector('.kch-s-upd') },
    ] : []),
    { title: () => tr('menuLang'), body: 'tourB9', win: 'set', get: () => setEl && setEl.querySelector('.kch-s-lang') },
    { title: () => tr('introHelp'), body: 'tourB10', win: 'set', get: () => setEl && setEl.querySelector('.kch-s-tour') },
    { title: () => tr('backupTitle'), body: 'tourB14', win: 'set', get: () => setEl && setEl.querySelector('.kch-s-bak') },
    { title: () => tr('menuBackup'), body: 'tourB15', win: 'bak', get: () => bakEl && bakEl.querySelector('.kch-b-save') },
    { title: () => tr('menuRestore'), body: 'tourB16', win: 'bak', get: () => bakEl && bakEl.querySelector('.kch-b-load') },
  ];

  let tourOrigMode = null; // tur chat şeklini geçici değiştirir; bitince eskisine döner
  function restoreTourMode() {
    const m = tourOrigMode;
    tourOrigMode = null;
    if (m && fsSet.mode !== m) setFsMode(m);
  }

  let introFollow = 0;
  function closeIntro() {
    clearInterval(introFollow);
    if (!introEl) return;
    restoreTourMode();
    window.removeEventListener('resize', placeIntro);
    introEl.remove();
    introEl = null;
    closeControlWindow();
    closeSettings();
    closeBackup();
    introSeen = true;
    try { GM_setValue(INTRO_KEY, true); } catch (e) { /* yoksay */ }
  }

  // Kalın yazılacak yerler **...** ile işaretlenir
  function setRich(p, text) {
    p.textContent = '';
    text.split('**').forEach((part, i) => {
      if (!part) return;
      p.appendChild(i % 2 ? h('b', '', part) : document.createTextNode(part));
    });
  }

  // Açıklama kutusunu hedefin soluna / sağına / altına / üstüne (sığan ilk yere) koyar, oku hedefe çevirir.
  // Hedef kontrol penceresinin içindeyse kutu pencerenin üstüne binmesin diye pencerenin dışına konur.
  function placeIntro() {
    if (!introEl) return;
    const step = TOUR[introIdx];
    const el = step.get ? step.get() : null;
    const spot = introEl.querySelector('.kch-tspot');
    const tip = introEl.querySelector('.kch-tip');
    const arrow = introEl.querySelector('.kch-arrow');
    const vw = innerWidth, vh = innerHeight, tw = tip.offsetWidth, th = tip.offsetHeight, gap = 18;
    const r = el && el.isConnected ? el.getBoundingClientRect() : null;
    if (!r || !r.width || !r.height) {
      spot.classList.add('kch-none');
      spot.style.cssText = 'left:50%;top:50%;width:0;height:0';
      tip.style.left = Math.round((vw - tw) / 2) + 'px';
      tip.style.top = Math.round((vh - th) / 2) + 'px';
      arrow.style.cssText = 'display:none';
      return;
    }
    spot.classList.remove('kch-none');
    spot.style.cssText = 'left:' + (r.left - 4) + 'px;top:' + (r.top - 4) + 'px;width:' + (r.width + 8) + 'px;height:' + (r.height + 8) + 'px';
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const boxEl = step.win === 'set' ? setEl : (step.win ? bakEl : (step.ctrl ? ctrlEl : null));
    const box = boxEl ? boxEl.getBoundingClientRect() : r; // kutunun kaçınacağı alan
    let side;
    if (box.left - gap - tw >= 8) side = 'left';
    else if (box.right + gap + tw <= vw - 8) side = 'right';
    else if (box.bottom + gap + th <= vh - 8) side = 'bottom';
    else side = 'top';
    let left, top;
    if (side === 'left' || side === 'right') {
      left = side === 'left' ? box.left - gap - tw : box.right + gap;
      top = clamp(cy - th / 2, 8, vh - th - 8);
    } else {
      top = side === 'bottom' ? box.bottom + gap : box.top - gap - th;
      left = clamp(cx - tw / 2, 8, vw - tw - 8);
    }
    tip.style.left = Math.round(left) + 'px';
    tip.style.top = Math.round(top) + 'px';
    arrow.style.cssText = 'display:block';
    if (side === 'left') { arrow.style.right = '-8px'; arrow.style.top = clamp(cy - top - 7, 14, th - 28) + 'px'; arrow.style.borderLeft = 'none'; arrow.style.borderBottom = 'none'; }
    else if (side === 'right') { arrow.style.left = '-8px'; arrow.style.top = clamp(cy - top - 7, 14, th - 28) + 'px'; arrow.style.borderRight = 'none'; arrow.style.borderTop = 'none'; }
    else if (side === 'bottom') { arrow.style.top = '-8px'; arrow.style.left = clamp(cx - left - 7, 14, tw - 28) + 'px'; arrow.style.borderRight = 'none'; arrow.style.borderBottom = 'none'; }
    else { arrow.style.bottom = '-8px'; arrow.style.left = clamp(cx - left - 7, 14, tw - 28) + 'px'; arrow.style.borderLeft = 'none'; arrow.style.borderTop = 'none'; }
  }

  function renderIntro() {
    if (!introEl) return;
    const step = TOUR[introIdx];
    const last = introIdx === TOUR.length - 1;
    // Gerekli pencere / sekme durumunu hazırla
    if (step.closeCtrl) closeControlWindow();
    let delay = 40;
    const wantWin = step.win || '';
    if (wantWin) { // Ayarlar / yedekleme penceresi kontrol penceresinin yerinde açılır
      if ((wantWin === 'set' && !setEl) || (wantWin === 'bak' && !bakEl)) {
        if (!ctrlEl && !setEl && !bakEl) { const a = tourBtn(); if (a) openControlWindow(a); }
        const src = setEl || bakEl || ctrlEl;
        if (src) {
          const r0 = src.getBoundingClientRect();
          const up0 = src.classList.contains('kch-anim-up');
          closeControlWindow();
          closeSettings();
          closeBackup();
          (wantWin === 'set' ? openSettingsWindow : openBackupWindow)(r0, up0);
          getHost().appendChild(introEl);
          delay = 200;
        }
      }
    } else {
      if (bakEl) closeBackup();
      if (setEl) closeSettings();
    }
    if (step.ctrl) {
      if (!ctrlEl) {
        const anchor = tourBtn();
        if (anchor) {
          openControlWindow(anchor);
          getHost().appendChild(introEl); // tur, yeni açılan kontrol penceresinin üstünde kalsın
          delay = 140;
        }
      }
      if (ctrlEl && step.tab && ctrlTab !== step.tab) {
        const tabBtn = ctrlEl.querySelector('.kch-tab[data-tab="' + step.tab + '"]');
        if (tabBtn) { tabBtn.click(); delay = 280; }
      }
      if (ctrlEl && step.mode && fsSet.mode !== step.mode) { setFsMode(step.mode); delay = Math.max(delay, 80); } // adımın gösterdiği şekle geç
    }
    introEl.querySelector('h4 span').textContent = step.title();
    const bodyEl = introEl.querySelector('p');
    setRich(bodyEl, tr(step.body));
    if (step.hint) { // sonuna "?" simgesi: üzerine gelince açıklama çıkar
      const q = h('span', 'kch-q', '?');
      q.tabIndex = 0;
      q.appendChild(h('span', 'kch-qtip', tr(step.hint)));
      bodyEl.appendChild(q);
    }
    introEl.querySelectorAll('.kch-tlang').forEach((b) => b.classList.toggle('kch-cur', b.dataset.code === lang));
    introEl.querySelector('.kch-tcount').textContent = (introIdx + 1) + ' / ' + TOUR.length;
    introEl.querySelector('.kch-skip').style.visibility = last ? 'hidden' : '';
    introEl.querySelector('.kch-back').style.display = introIdx === 0 ? 'none' : '';
    introEl.querySelector('.kch-next').textContent = tr(last ? 'introStart' : 'introNext');
    const tip = introEl.querySelector('.kch-tip');
    tip.classList.toggle('kch-first', !!step.first);
    tip.style.animation = 'none';
    void tip.offsetWidth;
    tip.style.animation = '';
    placeIntro();
    const idx = introIdx;
    setTimeout(() => {
      if (!introEl || introIdx !== idx) return;
      if (ctrlEl && step.mode && fsSet.mode !== step.mode) setFsMode(step.mode);
      // Sekme geçişi tutmadıysa tekrar dene, sonra konumla
      if (ctrlEl && step.tab && ctrlTab !== step.tab) {
        const tabBtn = ctrlEl.querySelector('.kch-tab[data-tab="' + step.tab + '"]');
        if (tabBtn) tabBtn.click();
        setTimeout(() => { if (introEl && introIdx === idx) placeIntro(); }, 280);
      }
      placeIntro();
    }, delay);
  }

  function openIntro() {
    closeIntro();
    introIdx = 0;
    tourOrigMode = fsSet.mode;
    introEl = createWindow('kch-intro', [
      '<div class="kch-tblock"></div><div class="kch-tspot kch-none"></div>',
      '<div class="kch-tip"><i class="kch-arrow"></i><h4><img class="kch-tlogo" alt=""><span></span></h4><p></p>',
      '<div class="kch-tlangs"></div>',
      '<div class="kch-tfoot"><button type="button" class="kch-skip" data-i18n="introSkip"></button>',
      '<span class="kch-tcount"></span><span class="kch-tbtns"><button type="button" class="kch-back" data-i18n="introBack"></button>',
      '<button type="button" class="kch-next"></button></span></div></div>',
    ]);
    const langBox = introEl.querySelector('.kch-tlangs');
    Object.keys(LANGS).forEach((code) => {
      const b = h('button', 'kch-tlang');
      b.type = 'button';
      b.appendChild(flagEl(code, 18, 12, 'margin-right:6px'));
      b.appendChild(document.createTextNode(LANGS[code]));
      b.dataset.code = code;
      b.onclick = () => setLanguage(code);
      langBox.appendChild(b);
    });
    const logo = introEl.querySelector('.kch-tlogo');
    logo.src = LOGO;
    logo.onerror = () => logo.remove();
    introEl.querySelector('.kch-skip').onclick = closeIntro;
    introEl.querySelector('.kch-back').onclick = () => { if (introIdx > 0) { introIdx--; renderIntro(); } };
    introEl.querySelector('.kch-next').onclick = () => {
      if (introIdx >= TOUR.length - 1) closeIntro(); else { introIdx++; renderIntro(); }
    };
    window.addEventListener('resize', placeIntro);
    clearInterval(introFollow);
    introFollow = setInterval(() => { if (!introEl) clearInterval(introFollow); else placeIntro(); }, 200);
    renderIntro();
  }

  // İlk kurulumda, bir kanal sayfası açılınca tur bir kez gösterilir
  // ---- Sürüm notları (changelog): her yeni sürümde bir kere açılır; panelin logosuna tıklayınca tekrar açılır ----
  // Her satır: [sürüm, [TR maddeler], [EN maddeler]]; en yeni en üstte, ara (yama) sürümler yok.
  const CHANGELOG = [
    ['1.47.11', [
      'Tam ekran ayarlarındaki **«Chat\'i gizle / göster»** düğmesi artık sütun sohbette de var.',
      'Hata ayıklama bilgisi açıkken sağ üstteki «Chat\'i göster» düğmesi bilgi yazısının altına kayıyor; kapalıyken eski yerinde duruyor.',
    ], [
      'The **“Hide / Show chat”** button in the fullscreen settings is now available for the column chat too.',
      'While Debug info is on, the “Show chat” button in the top-right moves below the info label; with it off, the button stays where it was.',
    ]],
    ['1.47.10', [
      'Sohbet gizliyken pop-up ve sütun sohbet arasında geçince ekranda beliren kısa siyah yanıp sönme giderildi.',
    ], [
      'Fixed the brief black flash when switching between pop-up and column chat while the chat is hidden.',
    ]],
    ['1.47.9', [
      'Tam ekran pop-up sohbette Kick\'in «Sohbet» başlığı yeniden gizlendi; başlıktaki kapatma okuna basınca sohbet artık kapanıp açılmaz hale gelmiyor.',
      'Sütun sohbet, bu okla kapatılan sohbet yüzünden boş açılmıyor.',
      'Betik başlığına lisans bilgisi (GPL-3.0) eklendi.',
    ], [
      'Kick\'s “Chat” header is hidden again in the fullscreen pop-up chat; its close arrow can no longer leave the chat stuck closed.',
      'The column chat no longer opens empty after the chat was closed with that arrow.',
      'License info (GPL-3.0) was added to the script header.',
    ]],
    ['1.47.8', [
      '**Reklam engelleyici (deneysel):** yayınları reklamsız oynatmayı dener. Ana pencerenin üst çubuğundaki yeni **kalkan simgesinden** açılır (yeşil = açık, kırmızı = kapalı); açtıktan sonra sayfayı yenile. Kick\'in yayın sunma şekline bağlı olduğundan Kick değişiklik yaparsa çalışmayabilir.',
      '**Hata ayıklama bilgisi:** reklam engelleyici penceresinde isteğe bağlı bir onay kutusu; yayının sağ üst köşesinde küçük, şeffaf bir durum yazısı gösterir. Reklam çıkarsa «REKLAM» uyarısı verir.',
      'Rehbere reklam engelleyici adımı eklendi.',
      'Sohbet geçmişi artık **15 saniyede bir** kaydediliyor; sekme değiştirince ya da sayfa kapanırken hemen kaydedilir. Kayıt başarısız olursa otomatik yeniden denenir, geçici bir depolama hatası artık mesaj kaybettirmez.',
      'Bir mesaj bazen geçmişe **iki kez kaydediliyordu**; düzeltildi.',
      'Küçük iç temizlik ve performans iyileştirmeleri.',
    ], [
      '**Ad Blocker (experimental):** tries to play streams without ads. Open it from the new **shield icon** in the main window\'s header (green = on, red = off) and reload the page after turning it on. It depends on how Kick serves streams, so it may stop working if Kick changes things.',
      '**Debug info:** an optional checkbox in the Ad Blocker window that shows a small transparent status label in the stream\'s top-right corner. It shows an “AD” warning if an ad shows up.',
      'The guided tour now includes an Ad Blocker step.',
      'Chat history is now saved **every 15 seconds**, and right away when you switch tabs or close the page. If a save fails it is retried automatically, so a temporary storage error no longer loses messages.',
      'A message could occasionally be **saved twice** in the history; fixed.',
      'Minor internal cleanup and performance improvements.',
    ]],
    ['1.45.11', [
      '**Güncelleme:** "kur" artık açılır pencere yerine Tampermonkey\'in kendi **sekme açma** komutunu kullanır; kurulum sayfası normal bir sekmede açılır.',
    ], [
      '**Update:** "install" now uses Tampermonkey\'s own **open-in-tab** command instead of a pop-up window; the install page opens in a normal tab.',
    ]],
    ['1.45.10', [
      '**Güncelleme:** "kur"a basıp Tampermonkey sekmesinden yayın sekmesine dönünce sayfa **kendiliğinden yenilenir**, yeni sürüm hemen devreye girer.',
    ], [
      '**Update:** after clicking "install" and returning from the Tampermonkey tab, the page **reloads by itself** so the new version takes effect right away.',
    ]],
    ['1.45.9', [
      '**Kısa rehber:** Ayarlar adımı önce **dişli düğmesini** gösterir; pencere bir sonraki adımda açılır.',
    ], [
      '**Quick guide:** the Settings step first points at the **gear button**; the window opens on the next step.',
    ]],
    ['1.45.8', [
      '"Güncellemeleri kontrol et" düğmesinin adı **"Güncellemeleri denetle"** oldu.',
    ], [
      'Small wording change in the Turkish interface: the update button is now called "Güncellemeleri denetle".',
    ]],
    ['1.45.7', [
      '**Kısa rehber:** Ayarlar penceresi tur sırasında kendiliğinden açılır; güncelleme kontrolü, dil ve rehber tanıtılır, en sonda yedekleme gösterilir. Logo adımı kaldırıldı.',
    ], [
      '**Quick guide:** the Settings window opens by itself during the tour and introduces the update check, language and guide, then shows backup last. The logo step was removed.',
    ]],
    ['1.45.6', [
      '**Kısa rehber** yenilendi: Anlık Çeviri sekmesi (çeviri, dil seçimi, çevrilmeyecek kelimeler, motor), Ayarlar düğmesi ve logoya tıklayınca açılan sürüm notları eklendi; eski "yakında" ve "bu düğme" ifadeleri düzeltildi.',
    ], [
      'The **quick guide** was refreshed: it now covers the Live Translation tab (translation, language choice, words not to translate, engine), the Settings button and the release notes opened by clicking the logo; the old "coming soon" and "this button" wording was fixed.',
    ]],
    ['1.45.5', [
      'Microsoft Edge çeviri motoru **kaldırıldı** (kullandığı resmî olmayan adres artık çalışmıyor). Motorlar: Google ve DeepL.',
    ], [
      'The Microsoft Edge translation engine was **removed** (the unofficial endpoint it used no longer works). Engines: Google and DeepL.',
    ]],
    ['1.45.4', [
      'Ayarlar penceresinden "Sürüm notları" satırı kaldırıldı; sürüm notlarına yine paneldeki **logoya tıklayarak** ulaşılır.',
    ], [
      'The "Release notes" row was removed from Settings; release notes are still opened by **clicking the logo** in the panel.',
    ]],
    ['1.45.3', [
      'Çeviri motoru kutusunun altına **durum satırı**: son çeviri seçilen motorla mı yapıldı, yoksa hata/anahtar eksikliği yüzünden Google\'a mı dönüldü, orada yazar.',
    ], [
      'A **status line** under the engine box shows whether the last translation used the selected engine or fell back to Google (error or missing key).',
    ]],
    ['1.45.2', [
      'Ayarlar\'dan açılan pencerelerde (dil, yedekleme) **geri** düğmesi artık Ayarlar\'a döner; çeviri sekmesindeki seçim kutuları daraltıldı.',
    ], [
      'In windows opened from Settings (language, backup) the **back** button now returns to Settings; the selection boxes in the translation tab are narrower.',
    ]],
    ['1.45.1', [
      'Çeviri motoru seçimi tek bir **açılır kutu** oldu: kutuda seçili servis yazar, tıklayınca servis listesi açılır.',
    ], [
      'The translation engine picker is now a single **dropdown box**: it shows the selected service and opens a list when clicked.',
    ]],
    ['1.45.0', [
      'Başlıktaki dört düğme tek **Ayarlar** (dişli) düğmesinde toplandı: güncelleme kontrolü, yedekleme, dil, tur ve sürüm notları ayrı bir pencerede.',
      'Çeviri motoru seçimi **kartlara** dönüştü.',
    ], [
      'The four header buttons are now one **Settings** (gear) button: update check, backup, language, tour and release notes open in a separate window.',
      'The translation engine picker is now a set of **cards**.',
    ]],
    ['1.44.0', [
      '**Güncellemeleri kontrol et** düğmesi (başlıkta, yenile simgesi): GitHub\'daki sürümü bakar; yeni sürüm varsa "kur" yazısına tıklayınca Tampermonkey kurar.',
      'Çeviri: **Çeviri motoru** seçimi — Google, Microsoft Edge (anahtarsız) veya DeepL (kendi API anahtarın). Biri çalışmazsa otomatik Google\'a düşer.',
      'Çeviri: **@etiketler** artık silinmez, korunarak çevrilir; cümle yapısı bozulmaz.',
    ], [
      'New **Check for updates** button (refresh icon in the header): looks up the version on GitHub; if a newer one exists, click the "install" text and Tampermonkey installs it.',
      'Translation: pick a **translation engine** — Google, Microsoft Edge (keyless) or DeepL (your own API key). If one fails it falls back to Google.',
      'Translation: **@mentions** are no longer removed; they are protected so the sentence stays intact.',
    ]],
    ['1.43.2', [
      'Diller artık **bayraklı**: arayüz dili, tur ve "Şu dile çevir" listesi. Çeviri satırlarında 🌐 yerine **hedef dilin bayrağı** görünür.',
      'Çeviri sekmesindeki **?** balonları pencereden taşmaz; yer yoksa yukarı açılır.',
    ], [
      'Languages now show **flags**: interface language, tour and the "Translate to chosen language" list. Translated lines show the **target language flag** instead of 🌐.',
      'The **?** tooltips in the translation tab no longer overflow the window; they open upward when there is no room below.',
    ]],
    ['1.43.1', [
      'Çeviri: **Valorant, CS2, LoL, Dota 2, Overwatch, Apex, Fortnite** vb. oyunların ajan/şampiyon, harita, silah ve argo terimleri (gg, clutch, eco, ace…) artık **kendiliğinden korunur**; "valorantta" gibi ekli yazımlar da dahil.',
    ], [
      'Translation: agent/champion, map, weapon and slang terms from **Valorant, CS2, LoL, Dota 2, Overwatch, Apex, Fortnite** and more (gg, clutch, eco, ace…) are now **protected automatically**, including suffixed forms like "valorantta".',
    ]],
    ['1.43.0', [
      'Çeviri: **kanal adı** ve "Çevrilmeyecek kelimeler" listesindeki kelimeler (yayıncı/oyun adı) çevrilmez; yer tutucu (`Xq0X`) ile korunur.',
      'Kick\'in **Yan Sohbet** penceresindeki mesajlar da çevrilir.',
      '"Şu dile çevir" açıklaması **?** balonuna taşındı; onay kutusundaki tik ortalandı.',
    ], [
      'Translation: the **channel name** and words in the "Words not to translate" list (streamer/game names) are kept as-is using placeholders (`Xq0X`).',
      'Messages in Kick\'s **Side Chat** window are translated too.',
      'The "Translate to chosen language" explanation moved into a **?** tooltip; the checkbox tick is centered.',
    ]],
    ['1.42.2', [
      '"Bu kanalda mesajları çevir" yine **ON/OFF anahtarı**; sadece "Şu dile çevir" onay kutusu olarak kaldı.',
    ], [
      '"Translate messages in this channel" is an **ON/OFF switch** again; only "Translate to chosen language" stays a checkbox.',
    ]],
    ['1.42.1', [
      'Anlık Çeviri sekmesindeki ON/OFF anahtarları **onay kutusuna** çevrildi; yazıya tıklayınca da kutu değişir.',
      '"Şu dile çevir" altına açıklama eklendi: varsayılan olarak panelin diline çevrilir, seçenek açılırsa listedeki dillerden birine.',
    ], [
      'The ON/OFF switches in the Live translation tab are now **checkboxes**; clicking the label toggles them too.',
      'Added an explanation under "Translate to chosen language": it translates to the panel language by default, or to a language from the list when enabled.',
    ]],
    ['1.42.0', [
      'Anlık Çeviri artık **kanal bazlı**: her kanalda ayrı açılıp kapanır (`kch_trans_ch`).',
      '**"Şu dile çevir"** seçeneği: varsayılan kapalı, çeviri panelin diline yapılır. Açınca panel dilinden bağımsız olarak 33 dilden biri seçilir (`kch_transtl`).',
    ], [
      'Live translation is now **per channel**: switch it on or off separately in each channel (`kch_trans_ch`).',
      '**"Translate to chosen language"** option: off by default (translates to the panel language). When on, pick one of 33 languages independent of the panel language (`kch_transtl`).',
    ]],
    ['1.41.1', [
      'Anlık Çeviri: sohbetin **takılması** giderildi. Satırlar toplu ve sadece değiştiyse işlenir, kendi eklediğimiz çeviri satırı yeni bir kayıt/çeviri işini tetiklemez; sohbet en alttaysa satır uzayınca oradan kaymaz.',
    ], [
      'Live translation: fixed **stuttering** chat. Rows are processed in batches and only when they changed, our own translation line no longer triggers more work; chat stays pinned to the bottom when a line grows.',
    ]],
    ['1.41.0', [
      '**Anlık Çeviri:** Üçüncü sekmedeki anahtarla açılır; başka dildeki mesajların altına seçili dilde çeviri satırı eklenir (`translate.googleapis.com`). Emote adları, linkler ve @etiketler gönderilmez. Varsayılan kapalı.',
      'Tampermonkey sürümünde çalışır; Firefox eklentisinde henüz yok.',
    ], [
      '**Live translation:** Enable it with the switch in the third tab; messages in other languages get a translation line in the selected language (`translate.googleapis.com`). Emote names, links and @mentions are not sent. Off by default.',
      'Works in the Tampermonkey version; not yet in the Firefox extension.',
    ]],
    ['1.40.3', [
      '**Otomatik güncelleme:** Tampermonkey artık yeni sürümleri GitHub\'dan kendisi bulup kurar (`@updateURL` / `@downloadURL`). Bu sürümü bir kere GitHub linkinden kurman yeterli.',
    ], [
      '**Auto-update:** Tampermonkey now finds and installs new versions from GitHub by itself (`@updateURL` / `@downloadURL`). Install this version once from the GitHub link.',
    ]],
    ['1.40.2', [
      'Sürüm notları listesine ara sürümler de eklenmeye başlandı (bundan sonrası için).',
    ], [
      'Patch releases are now listed in the release notes too (from now on).',
    ]],
    ['1.40.1', [
      'Sürüm notları açılınca arka plan **hafifçe kararır**; pencerenin dışına tıklayınca kapanır.',
    ], [
      'The background **dims slightly** when the release notes open; click outside to close.',
    ]],
    ['1.40.0', [
      '**Sürüm notları** penceresi eklendi; panelin başlığındaki **logoya** tıklayınca tekrar açılır.',
      'Rehber (tur) kutusu, panel sütun ↔ pop-up geçişinde yer değiştirince **onu takip eder**.',
    ], [
      'Added the **release notes** window; click the **logo** in the panel header to reopen it.',
      'The guided tour tip now **follows the panel** when it moves on column ↔ pop-up switch.',
    ]],
    ['1.39.0', [
      'Pop-up chat konum sırası kenarlarda gezer: **sol alt → sol üst → sağ üst → sağ alt**; konum ve boyut değişimi animasyonlu.',
      'Kontrol paneli, açan düğmeyle birlikte hareket eder (`setInterval` ile düğmeyi izler).',
      '**Chat\'i göster/gizle** düğmesi ayarların en üstünde, yeşil göz ikonlu.',
    ], [
      'Pop-up position cycle walks the screen edges: **bottom-left → top-left → top-right → bottom-right**; position and size changes are animated.',
      'The control panel moves together with the button that opened it.',
      '**Show/hide chat** button moved to the top of the settings, with a green eye icon.',
    ]],
    ['1.38.0', [
      'Sabitlenmiş mesaj pop-up\'ta Kick\'in kendi **göz / pin** düğmeleriyle yönetilir: yeni mesaj otomatik gizlenir, tam ekrandan çıkınca geri açılır.',
      'Yazı alanı kaydırma çubuğunu kapatmaz (footer genişliği `calc(100% - 14px)`); emote paneli kırpılmaz.',
      '**Boyut kilidi** sadece serbest boyutlandırmayı kilitler; hazır boyutlar her zaman değişir.',
    ], [
      'In pop-up mode the pinned message uses Kick\'s own **eye / pin** buttons: new ones auto-hide and are restored on exit.',
      'The input area no longer covers the scrollbar; the emote panel is no longer clipped.',
      'The **size lock** only locks free resizing; the presets always cycle.',
    ]],
    ['1.37.0', [
      'Rehber: önce **Sütun chat**, sonra **Pop-up chat** ayar düğmeleri anlatılır; tur bitince seçili mod geri yüklenir.',
      'Pop-up\'ta sabitlenmiş mesaj ve emote paneli opak; "sohbet duraklatıldı" düğmesi alt çubuğun üstüne alındı.',
      'Boyut kilidi açıkken köşeden serbest boyutlandırma tutamacı.',
    ], [
      'Tour: explains the **Column chat** then **Pop-up chat** settings buttons; the selected mode is restored afterwards.',
      'Pinned message and emote panel are opaque in pop-up; the "chat paused" button now sits above the footer.',
      'Free-resize handle when the size lock is open.',
    ]],
    ['1.36.0', [
      'Pop-up chat: **boyut** (Küçük/Orta/Büyük/Maksimum) ve **köşe** (4 konum) ön ayarları, taşıma ve boyut için ayrı **kilitler**.',
      'Bağış şeridi ve alt çubuk gizlenir; yazı alanı sadece fareyle üstüne gelince görünür.',
    ], [
      'Pop-up chat: **size** (Small/Medium/Large/Max) and **corner** (4 positions) presets with separate **locks** for moving and resizing.',
      'Donation strip and bottom bar hidden; the input only shows on hover.',
    ]],
    ['1.35.0', [
      '**Pop-up chat** (sıvı cam efekti): ayarlanabilir **saydamlık** ve **bulanıklık** (`backdrop-filter`), `kch_popup` ayarı.',
      'Sütun ↔ pop-up geçişi animasyonlu.',
    ], [
      '**Pop-up chat** (liquid-glass look): adjustable **opacity** and **blur** (`backdrop-filter`), stored in `kch_popup`.',
      'Animated column ↔ pop-up switch.',
    ]],
    ['1.34.0', [
      '**Yedekleme penceresi:** neden gerekli olduğu, yedekle / yedekten yükle düğmeleri; rehberde anlatılır.',
      'Üçüncü sekme: **Anlık Çeviri** (yakında).',
    ], [
      '**Backup window:** why it matters plus backup / restore buttons; explained in the tour.',
      'Third tab: **Live translation** (coming soon).',
    ]],
    ['1.33.0', [
      '**Yedekle (.json) / yedekten yükle:** tüm kayıtlar, favoriler ve ayarlar tek dosyada; eski `KickChatHistory` verilerini taşımak için.',
    ], [
      '**Backup (.json) / restore:** all records, favorites and settings in one file; for migrating from `KickChatHistory`.',
    ]],
    ['1.32.0', [
      'Rehberde "Herkesin mesajını kaydet" adımına **?** açıklama balonu.',
    ], [
      'A **?** tooltip on the "Record everyone" tour step.',
    ]],
    ['1.31.0', [
      'Rehber metinleri bölündü, önemli kelimeler **kalın** (`**…**` işaretlemesi), adımlar ayrıldı.',
    ], [
      'Tour texts split up, key words in **bold** (`**…**` markup), steps separated.',
    ]],
    ['1.30.0', [
      'Rehber artık **gerçek paneli** gezdirir: hedefi vurgular, açıklama kutusu oklarla gösterir; **Geri** düğmesi ve dil seçimi.',
    ], [
      'The tour now walks through the **real panel**: spotlight on the target, tip box with arrows; **Back** button and language picker.',
    ]],
    ['1.29.0', [
      'İlk kurulumda **kısa rehber**; panelde **?** düğmesiyle tekrar açılır (`kch_intro`).',
    ], [
      'First-run **quick guide**; reopen from the **?** button in the panel (`kch_intro`).',
    ]],
    ['1.28.0', [
      'Tam ekran ayarlarında değer satırına tıklayınca sıradaki seçeneğe geçer (genişlik, chat yeri).',
    ], [
      'In fullscreen settings, clicking a value row cycles to the next option (width, chat side).',
    ]],
    ['1.27.0', [
      'Eklenti adı **KickChatFeatures** oldu; geliştirici kredisi eklendi.',
    ], [
      'The extension is now **KickChatFeatures**; developer credit added.',
    ]],
    ['1.26.0', [
      '**Favoriler** kanallar arası çalışır (`kch_favidx` dizini, `GM_listValues`).',
    ], [
      '**Favorites** work across channels (`kch_favidx` index, `GM_listValues`).',
    ]],
    ['1.25.0', [
      'Küçük arayüz düzeltmeleri.',
    ], [
      'Minor UI fixes.',
    ]],
    ['1.24.0', [
      'Kontrol penceresinde sekmeler arası **kayarak geçiş** animasyonu.',
    ], [
      '**Sliding** transition between tabs in the control window.',
    ]],
    ['1.23.0', [
      'Kontrol penceresi iki sekmeye ayrıldı: **Chat Geçmişi** ve **Tam Ekran Chat**.',
    ], [
      'The control window is split into two tabs: **Chat History** and **Fullscreen Chat**.',
    ]],
    ['1.22.0', [
      'Kanal başına **"Herkesin mesajını kaydet"** anahtarı (`kch_all`).',
    ], [
      'Per-channel **"Record everyone"** switch (`kch_all`).',
    ]],
    ['1.21.0', [
      'Tam ekran sütun chat\'in **yeri (sağ ↔ sol)** seçilebilir, kayma animasyonuyla.',
    ], [
      'Fullscreen column chat **side (right ↔ left)** is selectable, with a slide animation.',
    ]],
    ['1.20.0', [
      'Alt pencerelerden (favoriler, dil, ayarlar) ana menüye **geri** düğmesi.',
    ], [
      '**Back** button from sub-windows (favorites, language, settings) to the main menu.',
    ]],
    ['1.19.0', [
      'Chat solda iken Kick kullanıcı kartı ve geçmiş paneli **kaydırılarak** ekrana sığdırılır.',
    ], [
      'With chat on the left, Kick\'s user card and the history panel are nudged to fit.',
    ]],
    ['1.18.0', [
      '**Tam ekran chat ayarları:** genişlik (Dar/Varsayılan/Geniş/Maksimum), yer, otomatik açılma (`kch_fsset`).',
    ], [
      '**Fullscreen chat settings:** width (Narrow/Default/Wide/Max), side, auto-open (`kch_fsset`).',
    ]],
    ['1.17.0', [
      '**Tam ekran sütun chat:** yayını tam ekran izlerken chat videonun yanında sütun olarak açılır.',
    ], [
      '**Fullscreen column chat:** while watching fullscreen the chat opens as a column next to the video.',
    ]],
    ['1.16.0', [
      'Tarih ve saatler seçilen dilin **yerel biçiminde** gösterilir.',
    ], [
      'Dates and times use the **locale format** of the chosen language.',
    ]],
    ['1.15.0', [
      '**Dil penceresi** ve tarayıcı dilinden **otomatik dil algılama**.',
    ], [
      '**Language window** and **automatic language detection** from the browser.',
    ]],
    ['1.14.0', [
      '**Çoklu dil** altyapısı (`tr`, `en`, `pt`, `de`, `fr`, `it`, `ja`), dil tercihi kaydedilir (`kch_lang`).',
    ], [
      '**Multi-language** support (`tr`, `en`, `pt`, `de`, `fr`, `it`, `ja`); the language choice is saved (`kch_lang`).',
    ]],
    ['1.13.0', [
      '**Kullanıcı arama**, favoriler penceresi, oynatıcı çubuğu düğmesi, kanal logunu indirme ve kopyalama.',
    ], [
      '**User search**, favorites window, player-bar button, channel log download and copy.',
    ]],
    ['1.12.0', [
      '**Favori mesajlar**; mesajlardaki linkler tıklanabilir; arama vurgusu linkleri bölmez.',
      'Tam ekran değişiminde Kick kartı yenilenirse panel yeni karta bağlanır.',
    ], [
      '**Favorite messages**; links in messages are clickable; search highlighting no longer splits links.',
      'If Kick\'s card is re-created on a fullscreen change, the panel re-attaches to the new card.',
    ]],
    ['1.11.0', [
      'Emote\'lu mesajlarda **çift yazım** (mesaj + alternatif metin) düzeltildi.',
    ], [
      'Fixed **double text** (message + alt text) in messages with emotes.',
    ]],
    ['1.10.0', [
      '**Kontrol penceresi** ve kendi hesap algılama/ekleme (`kch_self`); yanıt zinciri pencereleri (üst/alt mesajlar).',
    ], [
      '**Control window** and own-account detection/adding (`kch_self`); reply-chain windows (parents/children).',
    ]],
    ['1.9.0', [
      'Üst çubukta **aç/kapat düğmesi**; çoklu sekmede **lider sekme** kaydı (`kch_leader`), sekmeler arası senkron.',
    ], [
      '**On/off button** in the top bar; **leader tab** recording across tabs (`kch_leader`), cross-tab sync.',
    ]],
    ['1.8.0', [
      'Kullanıcı geçmişini **.txt olarak dışa aktarma**; kanal başına kayıt kapatma (`kch_disabled`).',
    ], [
      'Export a user\'s history as **.txt**; per-channel recording off switch (`kch_disabled`).',
    ]],
    ['1.7.0', [
      '**Yanıt zinciri** görünümü, gün ayırıcılar, emote öğrenme ve gizli mesaj tespiti.',
    ], [
      '**Reply chain** view, day separators, emote learning and hidden-message detection.',
    ]],
    ['1.0 – 1.6', [
      'İlk sürümler: chat mesajlarını **kullanıcı bazında kaydetme** ve Kick\'in kullanıcı kartının altında **geçmişi gösterme**.',
    ], [
      'First releases: **per-user chat recording** and **history shown under** Kick\'s native user card.',
    ]],
  ];
  let newsEl = null;
  let newsDim = null;
  function closeNews() {
    if (newsEl) { newsEl.remove(); newsEl = null; }
    if (newsDim) { newsDim.remove(); newsDim = null; }
  }
  function openNews() {
    if (newsEl) { closeNews(); return; }
    const cur = scriptVersion();
    const en = lang !== 'tr';
    // Arka plan, rehberdeki gibi hafifçe kararır; boş yere tıklayınca pencere kapanır
    newsDim = document.createElement('div');
    newsDim.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.6);animation:kch-dim-in .2s ease-out';
    newsDim.onclick = closeNews;
    getHost().appendChild(newsDim);
    newsEl = createWindow('kch-news', [
      '<div class="kch-head"><img class="kch-logo" alt=""><span class="kch-title kch-plain">', en ? 'Release notes' : 'Sürüm notları', '</span>',
      cur ? '<span class="kch-ver">v' + cur + '</span>' : '',
      '<button class="kch-x kch-close" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-newsbody"></div>',
    ]);
    fillLogo(newsEl);
    const body = newsEl.querySelector('.kch-newsbody');
    CHANGELOG.forEach((row, i) => {
      const h4 = document.createElement('h4');
      h4.appendChild(document.createTextNode(row[0]));
      if (i === 0) h4.appendChild(h('i', '', en ? 'new' : 'yeni'));
      body.appendChild(h4);
      const ul = h('ul', 'kch-news-list');
      (en ? row[2] : row[1]).forEach((it) => {
        const li = document.createElement('li');
        // `kod` parçaları sade metin, **kalın** parçalar vurgulu
        setRich(li, it.replace(/`/g, ''));
        ul.appendChild(li);
      });
      body.appendChild(ul);
    });
    newsEl.querySelector('.kch-close').onclick = closeNews;
    const r = newsEl.getBoundingClientRect();
    newsEl.style.left = Math.round(Math.max(8, (innerWidth - r.width) / 2)) + 'px';
    newsEl.style.top = Math.round(Math.max(16, (innerHeight - r.height) / 2)) + 'px';
  }
  function maybeShowNews() {
    if (newsEl || introEl || document.visibilityState !== 'visible' || !onChatPage()) return;
    const cur = scriptVersion();
    if (!cur) return;
    let last = '';
    try { last = GM_getValue(VER_KEY, '') || ''; } catch (e) { /* yoksay */ }
    if (last === cur) return;
    try { GM_setValue(VER_KEY, cur); } catch (e) { /* yoksay */ }
    if (!introSeen) return; // yeni kullanıcı: önce rehber, notlar gösterilmez
    openNews();
  }

  function maybeShowIntro() {
    if (introSeen || introEl || document.visibilityState !== 'visible' || !onChatPage()) return;
    openIntro();
  }

  // ---- Tam ekran chat ayarları penceresi (kontrol penceresinin yerinde açılır) ----
  function closeFsSettings() {
    if (!fsSetEl) return;
    fsSetEl.remove();
    fsSetEl = null;
    document.removeEventListener('pointerdown', onFsSetOutsidePointer, true);
  }
  function onFsSetOutsidePointer(e) { closeOnOutside(e, fsSetEl, closeFsSettings); }

  // Değer satırı: satırın tamamına tıklayınca değer sıradaki seçeneğe geçer
  // lock: { locked, title, onToggle } verilirse satırın sağında kilit düğmesi olur; kilitliyken satır tıklaması etkisizdir
  function fsValueRow(label, valueText, onClick, lock) {
    const row = h('div', 'kch-fsrow kch-click' + (lock && lock.locked && lock.freeze ? ' kch-locked' : ''));
    row.setAttribute('role', 'button');
    row.appendChild(h('span', '', label));
    const wrap = h('span', 'kch-vwrap');
    wrap.appendChild(h('span', 'kch-valbtn', valueText));
    if (lock) {
      const lb = h('button', 'kch-lockbtn' + (lock.locked ? ' kch-on' : ''));
      lb.type = 'button';
      lb.title = lock.title;
      lb.innerHTML = lock.locked ? ICON.lock : ICON.unlock;
      lb.onclick = (e) => { e.stopPropagation(); lock.onToggle(); };
      wrap.appendChild(lb);
    }
    row.appendChild(wrap);
    row.onclick = (lock && lock.locked && lock.freeze) ? null : onClick;
    return row;
  }

  function renderFsSettings() {
    if (!fsSetEl) return;
    const popup = fsSet.mode === 'popup';
    fsSetEl.querySelector('.kch-title').textContent = tr(popup ? 'fsPopup' : 'fsColumn');
    const body = fsSetEl.querySelector('.kch-fsbody');
    body.textContent = '';
    const content = h('div', 'kch-menu');
    if (fsChat) { // sadece tam ekranda: chat'i gizle / göster (en üst satır, iki modda da)
      const tg = h('button', 'kch-menu-btn');
      tg.type = 'button';
      tg.appendChild(h('span', '', tr(fsChatHidden ? 'fsChatShow' : 'popHide')));
      const ei = h('span', 'kch-mi-ico');
      ei.style.color = '#53fc18';
      ei.innerHTML = fsChatHidden
        ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
        : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.9 17.9A10.9 10.9 0 0 1 12 19c-6.4 0-10-7-10-7a18 18 0 0 1 5.1-5.9M9.9 5.2A9.7 9.7 0 0 1 12 5c6.4 0 10 7 10 7a18 18 0 0 1-2.2 3.2M1 1l22 22"/></svg>';
      tg.appendChild(ei);
      tg.onclick = () => { setFsChatHidden(!fsChatHidden); renderFsSettings(); };
      content.appendChild(tg);
    }
    if (popup) {
      const POS_LABEL = { bl: 'posBL', br: 'posBR', tl: 'posTL', tr: 'posTR', custom: 'posCustom' };
      const SIZE_LABEL = { small: 'popSzS', medium: 'popSzM', large: 'popSzL', max: 'fsWMax', custom: 'posCustom' };
      // Boyut: Küçük → Orta → Büyük → Maksimum → Küçük ... Kilit sadece köşeden serbest boyutlandırmayı kapatır.
      content.appendChild(fsValueRow(tr('popSize'), tr(SIZE_LABEL[popSet.size]), () => {
        const order = Object.keys(POP_SIZES);
        savePop({ size: order[(order.indexOf(popSet.size) + 1) % order.length] });
        renderFsSettings();
      }, { locked: popSet.sizeLock, title: tr('popLockSize'), onToggle: () => { savePop({ sizeLock: !popSet.sizeLock }); renderFsSettings(); } }));
      // Konum: Sol alt → Sol üst → Sağ üst → Sağ alt → ... (taşınmışsa "Özel" yazar, tıklayınca Sol alt'a döner).
      // Kilit: kilitliyken chat sürükleyerek taşınamaz; kilit açılınca chat'in üstünde ince taşıma şeridi çıkar.
      content.appendChild(fsValueRow(tr('popPos'), tr(POS_LABEL[popSet.pos]), () => {
        const order = ['bl', 'tl', 'tr', 'br'];
        const i = order.indexOf(popSet.pos);
        savePop({ pos: order[(i + 1) % order.length] });
        renderFsSettings();
      }, { locked: popSet.lock, title: tr('popLock'), onToggle: () => { savePop({ lock: !popSet.lock }); renderFsSettings(); } }));
      content.appendChild(fsSliderRow(tr('popOpacity'), 0, 100, popSet.op, '%', (v) => { popSet.op = v; applyPop(); }));
      content.appendChild(fsSliderRow(tr('popBlur'), 0, 40, popSet.blur, 'px', (v) => { popSet.blur = v; applyPop(); }));
      content.appendChild(fsAutoRow());
      const reset = h('button', 'kch-menu-btn');
      reset.type = 'button';
      reset.appendChild(h('span', '', tr('popReset')));
      reset.onclick = () => { savePop({ size: POP_DEFAULT.size, pos: POP_DEFAULT.pos, x: POP_DEFAULT.x, y: POP_DEFAULT.y }); renderFsSettings(); };
      content.appendChild(reset);
      body.appendChild(content);
      return;
    }
    // Genişlik: Varsayılan → Dar → Geniş → Maksimum → Varsayılan ...
    content.appendChild(fsValueRow(tr('fsWidth'), tr(WIDTH_LABEL[fsSet.width]), () => {
      const order = Object.keys(FS_WIDTHS);
      saveFsSet({ width: order[(order.indexOf(fsSet.width) + 1) % order.length] });
      renderFsSettings();
    }));
    // Chat yeri: Sağ ↔ Sol (tam ekrandaysa kayma animasyonu biter bitmez değer güncellenir)
    content.appendChild(fsValueRow(tr('fsSide'), tr(fsSet.side === 'left' ? 'fsLeft' : 'fsRight'), () => {
      changeFsSide(fsSet.side === 'left' ? 'right' : 'left');
      renderFsSettings();
      setTimeout(renderFsSettings, 330);
    }));
    content.appendChild(fsAutoRow());
    body.appendChild(content);
  }
  // Etiket + açık/kapalı anahtarı satırı
  function fsSwitchRow(label, on, onToggle) {
    const row = h('div', 'kch-fsrow');
    row.appendChild(h('span', '', label));
    const sw = h('button', 'kch-switch' + (on ? '' : ' kch-off'));
    sw.type = 'button';
    sw.setAttribute('role', 'switch');
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    sw.innerHTML = '<i class="kch-knob"></i><b></b>';
    sw.querySelector('b').textContent = tr(on ? 'switchOn' : 'switchOff');
    sw.onclick = onToggle;
    row.appendChild(sw);
    return row;
  }

  // "Tam ekranda chat'i otomatik aç" anahtarı satırı
  function fsAutoRow() {
    return fsSwitchRow(tr('fsAuto'), fsSet.auto, () => { saveFsSet({ auto: !fsSet.auto }); renderFsSettings(); });
  }

  // Kaydırıcı satırı: değer anında uygulanır, bırakınca kaydedilir
  function fsSliderRow(label, min, max, value, unit, onInput) {
    const row = h('div', 'kch-fsrow');
    row.appendChild(h('span', '', label));
    const r = document.createElement('input');
    r.type = 'range';
    r.className = 'kch-fsrange';
    r.min = String(min);
    r.max = String(max);
    r.value = String(value);
    const val = h('span', 'kch-fsval', value + unit);
    r.addEventListener('input', () => { val.textContent = r.value + unit; onInput(+r.value); });
    r.addEventListener('change', savePopSet);
    row.appendChild(r);
    row.appendChild(val);
    return row;
  }
  const WIDTH_LABEL = { default: 'fsWDefault', narrow: 'fsWNarrow', wide: 'fsWWide', max: 'fsWMax' };

  function openFsSettings(rect, up) {
    closeFsSettings();
    fsSetEl = createWindow('kch-fsset', [
      '<div class="kch-head"><button class="kch-x kch-back" data-i18n-title="back">', ICON.back, '</button>',
      '<span class="kch-title kch-plain"></span>',
      '<button class="kch-x kch-close" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-fsbody" style="display:flex;flex-direction:column;min-height:0;overflow-y:auto"></div>',
    ], 'kch-anim-' + (up ? 'up' : 'down'));
    fsSetEl.querySelector('.kch-back').onclick = backToMenu;
    fsSetEl.querySelector('.kch-close').onclick = closeFsSettings;
    placeBeside(fsSetEl, rect, up, 300);
    renderFsSettings();
    document.addEventListener('pointerdown', onFsSetOutsidePointer, true);
  }

  // =====================================================================
  // 12. KICK KARTINA BAĞLAMA
  // =====================================================================
  // ---- Kick'in kendi kartını bulup panele bağlama ----
  // Kartın HTML yapısını bilmeden çalışır: sayfada, tıklanan nick'in adını
  // birebir içeren ve sohbet satırı olmayan metni bulur, ondan yukarı çıkarak
  // kart boyutundaki en büyük kutuyu kart sayar.
  function findNativeCard(name, x, y) {
    const lname = name.toLowerCase();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let best = null, bestDist = Infinity, n;
    while ((n = walker.nextNode())) {
      const t = n.nodeValue;
      if (!t || t.length > 60 || t.trim().toLowerCase() !== lname) continue;
      const el = n.parentElement;
      if (!el || (panel && panel.contains(el)) || (chainEl && chainEl.contains(el)) || el.closest(ROW_SEL)) continue;

      let card = null, cur = el;
      while (cur && cur !== document.body) {
        const r = cur.getBoundingClientRect();
        if (r.width > 620 || r.height > 720) break;
        if (r.width >= 200 && r.height >= 120) card = cur;
        cur = cur.parentElement;
      }
      if (!card) continue;
      if (card.querySelector(ROW_SEL)) continue; // sohbet listesini içeren kutu kart olamaz
      if (!isShown(card)) continue;
      const r = card.getBoundingClientRect();
      if (r.bottom < 0 || r.right < 0 || r.top > innerHeight || r.left > innerWidth) continue; // ekran dışı
      const d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y);
      if (d > 1000) continue; // tıklanan yerden çok uzaktaki şeyler kart değil
      if (d < bestDist) { best = card; bestDist = d; }
    }
    return best;
  }

  // Kick'in kullanıcı kartı her zaman #user-identity'dir. Kart henüz yüklenmeden başka yerdeki aynı yazıya
  // (örn. videolar listesinde yayıncı adı) bağlanmamak için önce onu arar; içinde bu nick yazan, görünür olanı döner.
  function findIdentityCard(name) {
    const c = document.getElementById('user-identity');
    if (!c) return null;
    const r = c.getBoundingClientRect();
    if (r.width < 150 || r.height < 100 || !isShown(c)) return null;
    return c.textContent.toLowerCase().includes(name.toLowerCase()) ? c : null;
  }

  function placeUnder(card) {
    const r = card.getBoundingClientRect();
    const w = Math.max(240, Math.min(r.width, innerWidth - 16));
    const left = Math.max(8, Math.min(r.left, innerWidth - w - 8));
    const below = innerHeight - r.bottom - 14;
    const above = r.top - 14;
    const useBelow = below >= 160 || below >= above;
    const avail = Math.max(120, useBelow ? below : above);

    panel.style.width = w + 'px';
    panel.style.left = Math.round(left) + 'px';
    panel.style.maxHeight = Math.min(PANEL_MAX_HEIGHT, avail) + 'px';
    let top = useBelow ? r.bottom + 6 : r.top - 6 - panel.offsetHeight;
    // Panel her zaman ekranın içinde kalsın
    top = Math.max(8, Math.min(top, innerHeight - 128));
    panel.style.top = Math.round(top) + 'px';
  }

  function undock() {
    if (!panel) return;
    panel.dataset.docked = '';
    panel.classList.remove('kch-docked');
  }

  function stopDocking() {
    if (findTimer) { clearInterval(findTimer); findTimer = null; }
    if (followRaf) { cancelAnimationFrame(followRaf); followRaf = null; }
    cardEl = null;
  }

  // Chat solda iken Kick kartı yine chat sağdaymış gibi (ekranın sağ tarafında) açılır.
  // Kart ilk göründüğünde ayrı bir `translate` ile chat'in hemen yanına bir kez kaydırılır (Kick'in kendi transform'una
  // dokunulmaz). Sonra sabit kalır, böylece kart sürüklenerek istenen yere götürülebilir.
  function nudgeCardForLeftChat(card) {
    const placed = card.dataset.kchDx !== undefined;
    if (!(fsChat && fsChat.mode === 'column' && !fsChatHidden && fsSet.side === 'left')) {
      if (placed) { card.style.removeProperty('translate'); delete card.dataset.kchDx; }
      return;
    }
    if (placed) return;
    const dx = Math.round(fsChat.unit.getBoundingClientRect().right - card.getBoundingClientRect().left);
    card.style.translate = dx + 'px 0';
    card.dataset.kchDx = String(dx);
  }

  function dockTo(card) {
    cardEl = card;
    panel.dataset.docked = '1';
    panel.classList.add('kch-docked');
    const tick = () => {
      if (!panel || cardEl !== card) return;
      if (card.isConnected) nudgeCardForLeftChat(card);
      const r = card.getBoundingClientRect();
      const gone = !card.isConnected || r.width < 50 || r.height < 50 || !isShown(card);
      if (gone && Date.now() - fsChangeAt < 3000) { refindCard(); return; } // tam ekran geçişinde kart yenilendi
      if (gone) { // kart kapandı
        // Kartın içine az önce tıklanıp kapandıysa (✕ düğmesi) panel de kapanır
        if (CLOSE_WITH_CARD || Date.now() - lastCardClick < 800) { closePanel(); return; }
        stopDocking();
        undock();
        return; // panel bulunduğu yerde açık kalır, sürüklenebilir
      }
      placeUnder(card);
      followRaf = requestAnimationFrame(tick);
    };
    tick();
  }

  // Tam ekrana girip çıkınca Kick kartı yeni bir kutu olarak yeniden çizilebilir; paneli yeni karta tekrar bağlar
  function refindCard() {
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    startFindingCard(panel.querySelector('.kch-title').textContent.trim(), r.left + r.width / 2, r.top, 40);
  }

  function startFindingCard(name, x, y, maxTries) {
    stopDocking();
    undock();
    let tries = 0;
    findTimer = setInterval(() => {
      tries++;
      if (!panel) { stopDocking(); return; }
      // Önce Kick'in gerçek kartı; o hiç yoksa (yapı değişmişse) ~1 sn sonra metin tabanlı tahmine düşülür
      const card = findIdentityCard(name) ||
        (!document.getElementById('user-identity') && tries >= 8 ? findNativeCard(name, x, y) : null);
      if (card) {
        clearInterval(findTimer); findTimer = null;
        dockTo(card);
      } else if (tries > (maxTries || 15)) { // ~1.8 sn (tam ekran değişiminde ~5 sn) içinde bulunamazsa panel serbest kalır
        clearInterval(findTimer); findTimer = null;
      }
    }, 120);
  }

  // =====================================================================
  // 13. KONTROL PENCERESİ VE DÜĞMELER (aç/kapat, üst çubuk, oynatıcı çubuğu)
  // =====================================================================
  const NAV_BTN_ID = 'kch-nav-btn';       // üst çubuktaki düğme
  const PLAYER_BTN_ID = 'kch-player-btn'; // tam ekran / tiyatro modunda oynatıcı çubuğundaki düğme

  // Bu kanalda aç/kapat. Dönen değer: kapatıldıysa true
  function toggleChannel() {
    const s = channelSlug();
    const off = !(own(prefs.disabled, s) && prefs.disabled[s]);
    setDisabled(s, off);
    if (off) closePanel();
    updateNavBtn();
    return off;
  }

  // Kanaldaki tüm kayıtlı mesajları zaman sırasıyla okunur bir .txt dosyası olarak indirir
  function exportChannel() {
    const slug = channelSlug();
    const users = load(slug).users;
    const all = [];
    Object.keys(users).forEach((k) => {
      const u = users[k];
      (u.msgs || []).forEach((m) => all.push({ ts: m[0], who: u.name || k, reply: m[2], text: m[1] }));
    });
    if (!all.length) return;
    all.sort((a, b) => a.ts - b.ts);
    downloadLog('kick-' + slug + '-chat.txt',
      tr('channelLogTitle', { slug, count: msgCount(all.length), users: Object.keys(users).length }), all);
  }

  // ---- Kayıtlı kullanıcı arama (kontrol penceresinde) ----
  // Kayıtlı kullanıcılar arasında nick'inde yazılan harfler geçenleri bulur (baştan eşleşenler önde, sonra en son yazanlar)
  function matchUsers(slug, q) {
    const users = load(slug).users;
    const out = [];
    Object.keys(users).forEach((k) => {
      const u = users[k];
      if (!u.msgs || !u.msgs.length) return;
      const name = String(u.name || k);
      const i = name.toLowerCase().indexOf(q);
      if (i < 0) return;
      out.push({ u, name, starts: i === 0 ? 1 : 0, last: u.msgs[u.msgs.length - 1][0] });
    });
    out.sort((a, b) => (b.starts - a.starts) || (b.last - a.last));
    return out.slice(0, 50);
  }

  function setUserSel(i) {
    const items = ctrlEl ? ctrlEl.querySelectorAll('.kch-ures .kch-uitem') : [];
    if (!items.length) { userSel = -1; return; }
    userSel = (i + items.length) % items.length;
    items.forEach((el, n) => el.classList.toggle('kch-sel', n === userSel));
    items[userSel].scrollIntoView({ block: 'nearest' });
  }

  function renderUserResults() {
    if (!ctrlEl) return;
    userSel = -1;
    const q = ctrlEl.querySelector('.kch-uinput').value.trim().toLowerCase();
    const box = ctrlEl.querySelector('.kch-ures');
    box.textContent = '';
    const hint = (text) => box.appendChild(h('div', 'kch-uhint', text));
    if (!q) { hint(tr('userSearchHint')); return; }
    const res = matchUsers(ctrlEl.dataset.slug, q);
    if (!res.length) { hint(tr('userSearchNone')); return; }
    res.forEach(({ u, name }) => {
      const b = h('button', 'kch-uitem');
      b.type = 'button';
      const nm = h('span', '', name);
      nm.style.color = u.color || '#efeff1';
      b.appendChild(nm);
      b.appendChild(h('span', 'kch-ucount', msgCount(u.msgs.length)));
      b.onclick = () => openFromSearch(name);
      box.appendChild(b);
    });
  }

  function openFromSearch(name) {
    const r = ctrlEl.getBoundingClientRect();
    closeControlWindow();
    openPanel(name, r.left, r.top); // Kick kartı yoksa panel bu konumda serbest açılır
  }

  // ---- Kontrol penceresi ----
  function refreshControlWindow() {
    if (!ctrlEl) return;
    const off = isDisabled();
    const sw = ctrlEl.querySelector('.kch-switch');
    sw.classList.toggle('kch-off', off);
    sw.setAttribute('aria-checked', off ? 'false' : 'true');
    sw.title = tr(off ? 'clickEnable' : 'clickDisable');
    sw.querySelector('b').textContent = tr(off ? 'switchOff' : 'switchOn');
    const all = recordsEveryone(channelSlug());
    const swAll = ctrlEl.querySelector('.kch-sw-all');
    swAll.classList.toggle('kch-off', !all);
    swAll.setAttribute('aria-checked', all ? 'true' : 'false');
    swAll.title = tr(all ? 'clickDisable' : 'clickEnable');
    refreshTransPane();
    ctrlEl.querySelectorAll('.kch-segbtn[data-fsmode]').forEach((b) => b.classList.toggle('kch-on', b.dataset.fsmode === fsSet.mode));
    ctrlEl.querySelector('.kch-fslabel').textContent = tr(fsSet.mode === 'popup' ? 'fsPopSettings' : 'fsColSettings');
    swAll.querySelector('b').textContent = tr(all ? 'switchOn' : 'switchOff');
  }

  function onCtrlOutsidePointer(e) {
    const t = e.target;
    if (!(t instanceof Node)) return;
    if (ctrlEl && ctrlEl.contains(t)) return;
    if (introEl && introEl.contains(t)) return;
    if (t instanceof Element && t.closest('#' + NAV_BTN_ID + ', #' + PLAYER_BTN_ID)) return; // düğmenin kendi tıklaması aç/kapat yapar
    closeControlWindow();
  }

  function closeControlWindow() {
    if (!ctrlEl) return;
    clearInterval(ctrlFollow);
    ctrlEl.remove();
    ctrlEl = null;
    document.removeEventListener('pointerdown', onCtrlOutsidePointer, true);
  }

  // Aç/kapat düğmesinin altına (üst çubuk), düğme ekranın alt yarısındaysa üstüne (oynatıcı çubuğu) yerleştirir
  function placeControlWindow(anchor) {
    const r = anchor.getBoundingClientRect();
    const w = 350;
    ctrlEl.style.top = '';
    ctrlEl.style.bottom = '';
    ctrlEl.style.left = Math.round(Math.max(8, Math.min(r.right - w, innerWidth - w - 8))) + 'px';
    if (r.top > innerHeight / 2) {
      ctrlEl.style.bottom = Math.round(innerHeight - r.top + 6) + 'px';
      ctrlEl.style.maxHeight = Math.max(160, r.top - 14) + 'px';
      if (!ctrlEl.classList.contains('kch-anim-down')) ctrlEl.classList.add('kch-anim-up');
    } else {
      const top = Math.round(r.bottom + 6);
      ctrlEl.style.top = top + 'px';
      ctrlEl.style.maxHeight = Math.max(160, innerHeight - top - 8) + 'px';
      if (!ctrlEl.classList.contains('kch-anim-up')) ctrlEl.classList.add('kch-anim-down');
    }
  }

  // Dili değiştirir (fromRemote: başka sekmeden geldi, tekrar kaydetme) ve açık pencereleri yeni dilde çizer
  function setLanguage(code, fromRemote) {
    if (!own(LANGS, code)) return;
    lang = code;
    if (!fromRemote) { try { GM_setValue(LANG_KEY, code); } catch (e) { /* yoksay */ } }
    document.querySelectorAll('.kch-root').forEach(localize);
    if (!transCfg.custom) transSweep(); // çeviri dili panel dilini izliyor
    if (ctrlEl) { refreshControlWindow(); renderUserResults(); }
    if (introEl) renderIntro();
    renderLangList();
    renderOpenLists();
    if (chainEl) renderChain();
  }

  // "Kayıtlı kullanıcı ara" bölümü: açma/kapama, yazdıkça sonuç, Enter / Tab / ok tuşları
  function bindUserSearch() {
    const search = ctrlEl.querySelector('.kch-usearch');
    const input = ctrlEl.querySelector('.kch-uinput');
    ctrlEl.querySelector('.kch-m-find').onclick = () => {
      const open = search.classList.toggle('kch-open');
      if (open) { renderUserResults(); input.focus(); }
    };
    input.addEventListener('input', renderUserResults);
    // Yazarken Kick'in klavye kısayolları tetiklenmesin (Esc hariç, o pencereyi kapatır)
    ['keydown', 'keyup', 'keypress'].forEach((type) => input.addEventListener(type, (e) => {
      if (e.key !== 'Escape') e.stopPropagation();
    }));
    // Enter: tam eşleşen nick ya da tek sonuç varsa doğrudan açar. Birden fazla sonuç varsa ilk Enter ilk kişiyi
    // yeşil çerçeveyle seçer; Tab / ok tuşları seçimi kaydırır; sonraki Enter seçili kişiyi açar.
    input.addEventListener('keydown', (e) => {
      if (e.isComposing) return;
      const items = ctrlEl.querySelectorAll('.kch-ures .kch-uitem');
      if (userSel >= 0 && items.length && (e.key === 'Tab' || e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        e.preventDefault();
        setUserSel(userSel + (e.key === 'ArrowUp' || (e.key === 'Tab' && e.shiftKey) ? -1 : 1));
        return;
      }
      if (e.key !== 'Enter') return;
      const q = input.value.trim().toLowerCase();
      if (!q) return;
      const res = matchUsers(ctrlEl.dataset.slug, q);
      if (!res.length) return;
      e.preventDefault();
      if (userSel >= 0 && res[userSel]) { openFromSearch(res[userSel].name); return; }
      const exact = res.find((x) => x.name.toLowerCase() === q);
      if (exact || res.length === 1) { openFromSearch((exact || res[0]).name); return; }
      setUserSel(0);
    });
  }

  function openControlWindow(anchor) {
    ctrlEl = createWindow('kch-ctrl', [
      '<div class="kch-head"><img class="kch-logo" alt=""><span class="kch-title">KickChatFeatures</span><span class="kch-ver"></span>',
      AD_CAN ? '<button class="kch-x kch-hshield" data-i18n-title="adBlock">' + ICON.shield + '</button>' : '',
      '<button class="kch-x kch-hset" data-i18n-title="menuSettings">', ICON.gear, '</button>',
      '<button class="kch-x kch-close" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-tabbar"><div class="kch-seg kch-tabseg" data-sel="', ctrlTab, '"><i class="kch-segind"></i>',
      '<button type="button" class="kch-segbtn kch-tab" data-tab="history" data-i18n="tabHistory"></button>',
      '<button type="button" class="kch-segbtn kch-tab" data-tab="fs" data-i18n="tabFullscreen"></button>',
      '<button type="button" class="kch-segbtn kch-tab" data-tab="trans" data-i18n="tabTranslate"></button></div></div>',
      // Sekme 1: chat geçmişi
      '<div class="kch-menu kch-tabpane" data-pane="history">',
      '<div class="kch-trow"><span data-i18n="onThisChannel"></span>',
      '<button type="button" class="kch-switch" role="switch" aria-checked="true"><i class="kch-knob"></i><b></b></button></div>',
      '<div class="kch-trow"><span data-i18n="recordAll"></span>',
      '<button type="button" class="kch-switch kch-sw-all" role="switch" aria-checked="false"><i class="kch-knob"></i><b></b></button></div>',
      '<button type="button" class="kch-menu-btn kch-m-dl"><span data-i18n="downloadChannel"></span><span class="kch-mi-ico">', ICON.download, '</span></button>',
      '<button type="button" class="kch-menu-btn kch-m-fav"><span data-i18n="favTitle"></span><span class="kch-mi-ico">', ICON.star, '</span></button>',
      '<button type="button" class="kch-menu-btn kch-m-find"><span data-i18n="menuFind"></span><span class="kch-mi-ico">', ICON.search, '</span></button>',
      '<div class="kch-usearch"><input class="kch-search kch-uinput" data-i18n-ph="nickPlaceholder" autocomplete="off">',
      '<div class="kch-ures"></div></div>',
      '</div>',
      // Sekme 2: tam ekran chat (chat şekli seçici: şimdilik sadece sütun chat seçilebilir)
      '<div class="kch-menu kch-tabpane" data-pane="fs">',
      '<div class="kch-seglabel" data-i18n="fsMode"></div>',
      '<div class="kch-seg"><button type="button" class="kch-segbtn" data-fsmode="column" data-i18n="fsColumn"></button>',
      '<button type="button" class="kch-segbtn" data-fsmode="popup" data-i18n="fsPopup"></button></div>',
      '<button type="button" class="kch-menu-btn kch-m-fs"><span class="kch-fslabel"></span><span class="kch-mi-ico">', ICON.chevron, '</span></button>',
      '</div>',
      // Sekme 3: anlık çeviri
      '<div class="kch-menu kch-tabpane" data-pane="trans">',
      '<div class="kch-trow"><span data-i18n="transOn"></span>',
      '<button type="button" class="kch-switch kch-sw-trans" role="switch" aria-checked="false"><i class="kch-knob"></i><b></b></button></div>',
      '<div class="kch-trow kch-cbrow"><button type="button" class="kch-cb kch-sw-tcustom" role="checkbox" aria-checked="false"></button>',
      '<span data-i18n="transCustom"></span><span class="kch-q" tabindex="0">?<span class="kch-qtip kch-qt-custom"></span></span></div>',
      '<div class="kch-tselwrap" style="display:none"><button type="button" class="kch-transsel kch-tselbtn"></button><div class="kch-tlistbox" style="display:none"></div></div>',
      '<div class="kch-seglabel kch-transtgt"></div>',
      '<div class="kch-trow"><span data-i18n="transEngine"></span><span class="kch-q" tabindex="0">?<span class="kch-qtip kch-qt-eng"></span></span></div>',
      '<div class="kch-engwrap"><button type="button" class="kch-transsel kch-tselbtn kch-engbtn"></button><div class="kch-tlistbox kch-englist" style="display:none"></div></div>',
      '<div class="kch-seglabel kch-engstat"></div>',
      '<input class="kch-transin kch-deeplkey" type="password" data-i18n-ph="transKeyPh" autocomplete="off" spellcheck="false" style="display:none">',
      '<div class="kch-trow"><span data-i18n="transSkip"></span><span class="kch-q" tabindex="0">?<span class="kch-qtip kch-qt-skip"></span></span></div>',
      '<input class="kch-transin" data-i18n-ph="transSkipPh" autocomplete="off" spellcheck="false">',
      '<div class="kch-seglabel" data-i18n="transNote"></div>',
      '</div>',
    ]);
    ctrlEl.dataset.slug = channelSlug();
    ctrlEl.dataset.anchor = anchor.id;
    ctrlAnchorId = anchor.id;
    ctrlEl.querySelector('.kch-ver').textContent = scriptVersion() ? 'v' + scriptVersion() : '';
    fillLogo(ctrlEl);
    const cl = ctrlEl.querySelector('.kch-logo');
    if (cl) { cl.classList.add('kch-logolink'); cl.title = tr('newsOpen'); cl.onclick = (e) => { e.stopPropagation(); openNews(); }; }
    placeControlWindow(anchor);
    // Düğme yer değiştirirse (sütun ↔ pop-up geçişi, yeniden boyutlanma) pencere de onunla gelir
    clearInterval(ctrlFollow);
    ctrlFollow = setInterval(() => {
      if (!ctrlEl) { clearInterval(ctrlFollow); return; }
      const a = document.getElementById(ctrlAnchorId);
      if (a && a.isConnected) placeControlWindow(a);
    }, 200);

    ctrlEl.querySelector('.kch-close').onclick = closeControlWindow;
    ctrlEl.querySelector('.kch-switch').onclick = () => { toggleChannel(); };
    ctrlEl.querySelector('.kch-sw-all').onclick = () => {
      const s = channelSlug();
      setRecordAll(s, !recordsEveryone(s));
      refreshControlWindow();
      renderPanelIfOpen();
    };
    ctrlEl.querySelector('.kch-m-dl').onclick = exportChannel;
    ctrlEl.querySelector('.kch-sw-trans').onclick = () => setTrans(!transOn);
    ctrlEl.querySelector('.kch-sw-tcustom').onclick = () => saveTransCfg({ custom: !transCfg.custom });
    ctrlEl.querySelectorAll('.kch-cbrow').forEach((row) => { // yazıya tıklayınca da kutucuk değişir
      row.onclick = (e) => { if (!e.target.closest('.kch-cb') && !e.target.closest('.kch-q')) row.querySelector('.kch-cb').click(); };
      row.style.cursor = 'pointer';
    });
    const tbox = ctrlEl.querySelector('.kch-tlistbox');
    Object.keys(TRANS_LANGS).forEach((code) => {
      const it = document.createElement('div');
      it.className = 'kch-tli';
      it.dataset.code = code;
      it.appendChild(flagEl(code));
      it.appendChild(document.createTextNode(TRANS_LANGS[code]));
      it.onclick = () => { tbox.style.display = 'none'; saveTransCfg({ lang: code }); };
      tbox.appendChild(it);
    });
    ctrlEl.querySelector('.kch-tselbtn').onclick = () => {
      const open = tbox.style.display === 'none';
      tbox.style.display = open ? '' : 'none';
      if (open) { const c = tbox.querySelector('.kch-cur'); if (c) tbox.scrollTop = Math.max(0, c.offsetTop - 60); }
    };
    // "?" balonları pencere içinde kalsın: yatayda sığdır, altta yer yoksa yukarı aç
    ctrlEl.querySelectorAll('.kch-q').forEach((q) => {
      const fit = () => {
        const tip = q.querySelector('.kch-qtip');
        if (!tip) return;
        const w = ctrlEl.getBoundingClientRect(), r = q.getBoundingClientRect();
        const tw = Math.min(250, w.width - 16);
        tip.style.width = tw + 'px';
        let l = r.left + r.width / 2 - tw / 2;
        l = Math.max(w.left + 8, Math.min(l, w.right - 8 - tw));
        tip.style.left = (l - r.left) + 'px';
        const th = tip.offsetHeight;
        const below = w.bottom - r.bottom - 8, above = r.top - w.top - 8;
        if (th <= below || below >= above) { tip.style.top = 'calc(100% + 8px)'; tip.style.bottom = 'auto'; }
        else { tip.style.top = 'auto'; tip.style.bottom = 'calc(100% + 8px)'; }
      };
      q.addEventListener('mouseenter', fit);
      q.addEventListener('focus', fit);
    });
    const engBox = ctrlEl.querySelector('.kch-englist');
    [['google', 'Google'], ['deepl', 'DeepL']].forEach(([id, name]) => {
      const it = document.createElement('div');
      it.className = 'kch-tli';
      it.dataset.eng = id;
      it.textContent = name;
      it.onclick = () => { engBox.style.display = 'none'; saveTransCfg({ engine: id }); };
      engBox.appendChild(it);
    });
    ctrlEl.querySelector('.kch-engbtn').onclick = () => { engBox.style.display = engBox.style.display === 'none' ? '' : 'none'; };
    const tkey = ctrlEl.querySelector('.kch-deeplkey');
    tkey.onchange = () => saveTransKey(tkey.value);
    tkey.onkeydown = (e) => { if (e.key === 'Enter') tkey.blur(); e.stopPropagation(); };
    const tskip = ctrlEl.querySelector('.kch-transin:not(.kch-deeplkey)');
    tskip.onchange = () => saveTransSkip(tskip.value);
    tskip.onkeydown = (e) => { if (e.key === 'Enter') tskip.blur(); e.stopPropagation(); };
    // Favoriler ve Dil, kontrol penceresinin yerinde ayrı bir pencere olarak açılır
    const openFromCtrl = (open) => () => {
      const r = ctrlEl.getBoundingClientRect();
      const up = ctrlEl.classList.contains('kch-anim-up');
      fromSettingsRet = null;
      closeControlWindow();
      open(r, up);
    };
    ctrlEl.querySelector('.kch-hset').onclick = openFromCtrl(openSettingsWindow);
    const hshield = ctrlEl.querySelector('.kch-hshield');
    if (hshield) { hshield.classList.toggle('kch-on', adOn); hshield.classList.toggle('kch-bad', !adOn); hshield.onclick = openFromCtrl(openAdWindow); }
    ctrlEl.querySelector('.kch-m-fs').onclick = openFromCtrl(openFsSettings);
    ctrlEl.querySelectorAll('.kch-segbtn[data-fsmode]').forEach((b) => { b.onclick = () => setFsMode(b.dataset.fsmode); });
    ctrlEl.querySelector('.kch-m-fav').onclick = openFromCtrl(openFavs);
    bindUserSearch();

    // Sekmeler: son seçilen sekme hatırlanır
    const showTab = (tab, animate) => {
      if (animate && tab !== ctrlTab) ctrlEl.dataset.tabdir = ['history', 'fs', 'trans'].indexOf(tab) > ['history', 'fs', 'trans'].indexOf(ctrlTab) ? 'r' : 'l'; // sağa/sola kayarak geçer
      ctrlTab = tab;
      ctrlEl.querySelector('.kch-tabseg').dataset.sel = tab;
      ctrlEl.querySelectorAll('.kch-tab').forEach((b) => b.classList.toggle('kch-on', b.dataset.tab === tab));
      ctrlEl.querySelectorAll('.kch-tabpane').forEach((p) => p.classList.toggle('kch-open', p.dataset.pane === tab));
    };
    ctrlEl.querySelectorAll('.kch-tab').forEach((b) => { b.onclick = () => showTab(b.dataset.tab, true); });
    showTab(ctrlTab);

    refreshControlWindow();
    document.addEventListener('pointerdown', onCtrlOutsidePointer, true);
  }

  // Favoriler / Dil / Tam ekran chat ayarları pencerelerinden ana menüye (kontrol penceresine) döner
  function backToMenu() {
    const toSet = fromSettingsRet;
    fromSettingsRet = null;
    const anchor = document.getElementById(ctrlAnchorId);
    closeFavs();
    closeLangWindow();
    closeSettings();
    closeFsSettings();
    closeBackup();
    closeAdWindow();
    if (toSet) { openSettingsWindow(toSet.r, toSet.u); return; }
    if (anchor) openControlWindow(anchor);
  }

  function toggleControlWindow(anchor) {
    if (ctrlEl) closeControlWindow(); else openControlWindow(anchor);
  }

  // Kanal değiştiyse açık kontrol penceresi kapanır
  function closeStaleControlWindow() {
    if (ctrlEl && ctrlEl.dataset.slug !== channelSlug()) closeControlWindow();
  }

  // ---- Üst çubuk ve oynatıcı çubuğu düğmeleri ----
  function updateNavBtn() {
    refreshControlWindow();
    const off = isDisabled();
    [NAV_BTN_ID, PLAYER_BTN_ID].forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.style.opacity = off ? '0.4' : '1';
      btn.style.filter = off ? 'grayscale(1)' : '';
    });
  }

  // inPlayer: oynatıcı çubuğundaki (tam ekran / tiyatro) düğme, Kick'in oradaki şeffaf ikon düğmelerinin stilini alır
  function createNavBtn(id, inPlayer) {
    const btn = document.createElement('button');
    btn.id = id;
    btn.type = 'button';
    // Kick'in kendi ikon düğmeleriyle aynı öznitelikler (boyut ve hover stili onlardan gelir)
    btn.setAttribute('data-scope', 'button');
    btn.setAttribute('data-part', 'root');
    btn.setAttribute('data-slot', 'button');
    btn.setAttribute('data-variant', inPlayer ? 'transparent' : 'default');
    btn.setAttribute('data-size', inPlayer ? 'md' : 'sm');
    btn.setAttribute('data-icon-only', 'true');
    if (inPlayer) btn.className = 'text-media-fg-default';
    const size = inPlayer ? 20 : 18;
    const img = document.createElement('img');
    img.alt = 'KickChatFeatures';
    img.src = LOGO;
    img.width = size;
    img.height = size;
    img.style.cssText = 'width:' + size + 'px;height:' + size + 'px;border-radius:4px;display:block';
    img.onerror = () => { img.remove(); btn.textContent = 'KCH'; };
    btn.appendChild(img);
    btn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); toggleControlWindow(btn); });
    return btn;
  }

  // Üst çubuktaki sağ ikon grubunun son düğmesi profil resmidir ve aria-label'ı kullanıcı adıdır
  function detectSelfName(group) {
    const last = group.lastElementChild;
    if (!last || last.id === NAV_BTN_ID || last.tagName !== 'BUTTON' || !last.querySelector('img')) return;
    addSelfName(last.getAttribute('aria-label'));
  }

  // Sadece sohbeti olan sayfalarda (yayın kanalları) düğme gösterilir; ana sayfa, gözat vb. sayfalarda gizlenir
  // Chat kutusu varsa (boş chat'te mesaj satırı olmasa bile) düğme gösterilir
  const onChatPage = () => !noChannel() &&
    (!!fsChat || !!document.getElementById('channel-chatroom') || !!document.querySelector(ROW_SEL));

  // Düğmeyi (yoksa oluşturup) ikon grubunun başına koyar
  function mountButton(id, group, inPlayer) {
    let btn = document.getElementById(id);
    if (!btn) btn = createNavBtn(id, inPlayer);
    if (btn.parentElement !== group) group.insertBefore(btn, group.firstChild);
  }

  // Kick'in üst çubuğundaki sağ ikon grubuna aç/kapat düğmesi (popout / tam ekranda üst çubuk yoktur, menü komutu kullanılır)
  function ensureNavBtn() {
    const ref = document.querySelector('[data-testid="kicks-top-nav"]');
    const group = ref && ref.parentElement;
    if (!group) { if (ctrlEl && ctrlEl.dataset.anchor === NAV_BTN_ID) closeControlWindow(); return; }
    detectSelfName(group);
    closeStaleControlWindow();
    if (!onChatPage()) {
      const btn = document.getElementById(NAV_BTN_ID);
      if (btn) btn.remove();
      closeControlWindow();
      return;
    }
    mountButton(NAV_BTN_ID, group, false);
    updateNavBtn();
  }

  // Tam ekran / tiyatro modunda üst çubuk görünmez. O modlarda düğme oynatıcı çubuğunun sağ ikon grubunun başına
  // (PiP düğmesinin soluna) konur ve pencere yukarı doğru açılır.
  function ensurePlayerBtn() {
    const mode = !!(document.fullscreenElement || document.webkitFullscreenElement || document.querySelector('[data-theatre="true"]'));
    if (mode !== playerMode) { playerMode = mode; closeControlWindow(); }
    closeStaleControlWindow();
    const ref = document.querySelector('[data-testid="video-player-pip"]');
    const group = ref && ref.parentElement;
    if (!mode || !group || !onChatPage()) {
      const btn = document.getElementById(PLAYER_BTN_ID);
      if (btn) btn.remove();
      return;
    }
    mountButton(PLAYER_BTN_ID, group, true);
    updateNavBtn();
  }

  // =====================================================================
  // 14. OLAYLAR (nick tıklaması, Esc, Kick kartını koruma)
  // =====================================================================
  // Kick kendi nick'imizin düğmesini devre dışı bırakır (tıklanamaz). CSS ile düğmeyi pointer-events:none yaptığımız için
  // tıklama altındaki satıra düşer; imleç o düğmenin üstündeyse bunu nick tıklaması sayarız.
  function disabledNickAt(t, x, y) {
    const row = t.closest(ROW_SEL);
    if (!row) return null;
    const b = row.querySelector('button[data-prevent-expand][disabled][title]');
    if (!b) return null;
    const r = b.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom ? b : null;
  }

  // Nick tıklayınca panel açılır
  function onDocumentClick(e) {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (isDisabled()) return;
    if (panel && panel.contains(t)) return;
    if (chainEl && chainEl.contains(t)) return;
    if (cardEl && cardEl.contains(t)) { lastCardClick = Date.now(); return; } // kart içi tıklamalar

    // Sabitlenmiş mesajdaki nick (satır değil, "sent-by" içinde; title yok, metin nick'in kendisi)
    const pinnedNick = t.closest('[data-testid="sent-by"] button[data-prevent-expand]');
    const nickEl = t.closest(NICK_SEL) || pinnedNick || disabledNickAt(t, e.clientX, e.clientY);
    if (nickEl && (pinnedNick || nickEl.closest(ROW_SEL))) {
      const name = (nickEl.getAttribute('title') || nickEl.textContent || '').trim();
      if (name) {
        openPanel(name, e.clientX, e.clientY);
        return;
      }
    }
    if (panel && CLOSE_ON_OUTSIDE_CLICK) closePanel();
  }

  // Panele / zincir penceresine tıklamak Kick'in kartını "dışarı tıklandı" diye kapatmasın
  function shieldFromKick(e) {
    if (panel && panel.dataset.docked === '1' && e.target instanceof Node &&
        (panel.contains(e.target) || (chainEl && chainEl.contains(e.target)))) {
      e.stopPropagation();
    }
  }

  function bindUiEvents() {
    document.addEventListener('click', onDocumentClick, true);
    ['pointerdown', 'mousedown', 'mouseup', 'pointerup', 'touchstart', 'focusin'].forEach((type) => {
      window.addEventListener(type, shieldFromKick, true);
    });
    document.addEventListener('fullscreenchange', moveToHost);
    document.addEventListener('webkitfullscreenchange', moveToHost);
    window.addEventListener('pagehide', exitFsChat);
    // Esc: önce zincir penceresini, sonra paneli kapatır
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (introEl) { closeIntro(); return; }
      if (adEl) { closeAdWindow(); return; }
      if (bakEl) { closeBackup(); return; }
      if (fsSetEl) { closeFsSettings(); return; }
      if (setEl) { closeSettings(); return; }
      if (langEl) { closeLangWindow(); return; }
      if (favEl) { closeFavs(); return; }
      if (ctrlEl) { closeControlWindow(); return; }
      if (chainEl) closeChain(); else closePanel();
    });
  }

  // =====================================================================
  // 15. MENÜ KOMUTLARI (Tampermonkey menüsü)
  // =====================================================================
  const UPDATE_URL = 'https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js';
  const scriptVersion = () => (typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) || '';

  function debugSnapshot() {
    const c = freshCtx();
    const rows = Array.prototype.slice.call(document.querySelectorAll(ROW_SEL), -25).map((r) => {
      const p = parsedRows.get(r);
      const m = p && p.msg;
      return {
        dataIndex: r.getAttribute('data-index'),
        nick: m ? m.name : null,
        saat: m ? m.timeLabel : null,
        metin: m ? m.text.slice(0, 60) : null,
        yanit: m ? m.reply.slice(0, 60) : null,
        taze: m ? isFresh(m.timeLabel, c, p.seenAt) : null,
      };
    });
    return {
      surum: scriptVersion(),
      imza: KB_TAG,
      yol: location.pathname,
      simdi: new Date().toISOString(),
      sayfaAcilisi: new Date(loadStart).toISOString(),
      ekrandakiSatir: document.querySelectorAll(ROW_SEL).length,
      kayitliAnahtar: recorded.size,
      lider: leader,
      sekmeId: tabId,
      kendiHesaplar: selfNames,
      sonSatirlar: rows,
      gunluk: dbgLog,
    };
  }

  // ---- Yedekle / yedekten yükle (ad değişikliği ya da başka bilgisayara taşıma için) ----
  const BACKUP_SKIP = [LEADER_KEY, INTRO_KEY, VER_KEY, 'kch_transkey']; // geçici / kullanıcıya özel işaretler yedeklenmez

  function backupAll() {
    flush();
    const data = {};
    let keys = [];
    try { keys = GM_listValues(); } catch (e) { /* yoksay */ }
    keys.forEach((k) => {
      if (k.indexOf('kch_') !== 0 || BACKUP_SKIP.indexOf(k) >= 0) return;
      data[k] = GM_getValue(k);
    });
    const n = Object.keys(data).length;
    const day = new Date().toISOString().slice(0, 10);
    downloadFile('KickChatFeatures-yedek-' + day + '.json',
      JSON.stringify({ app: 'KickChatFeatures', type: 'backup', version: 1, date: new Date().toISOString(), data }), 'application/json');
    alert(tr('backupDone', { n }));
  }

  function restoreAll() {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json,application/json';
    inp.onchange = () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        let b = null;
        try { b = JSON.parse(String(rd.result)); } catch (e) { /* yoksay */ }
        const keys = b && b.app === 'KickChatFeatures' && b.type === 'backup' && b.data && typeof b.data === 'object'
          ? Object.keys(b.data).filter((k) => k.indexOf('kch_') === 0 && BACKUP_SKIP.indexOf(k) < 0) : [];
        if (!keys.length) { alert(tr('restoreBad')); return; }
        if (!confirm(tr('restoreAsk', { n: keys.length }))) return;
        restoring = true;
        dirtySlugs.clear();
        keys.forEach((k) => { try { GM_setValue(k, b.data[k]); } catch (e) { /* yoksay */ } });
        alert(tr('restoreDone', { n: keys.length }));
        location.reload();
      };
      rd.readAsText(f);
    };
    inp.click();
  }

  function closeBackup() {
    if (!bakEl) return;
    bakEl.remove();
    bakEl = null;
    document.removeEventListener('pointerdown', onBakOutsidePointer, true);
  }

  function onBakOutsidePointer(e) { closeOnOutside(e, bakEl, closeBackup, introEl); }

  // Yedekleme penceresi: neden gerekli + yedekle / yedekten yükle (kontrol penceresinin yerinde açılır)
  function openBackupWindow(rect, up) {
    closeBackup();
    bakEl = createWindow('kch-backup', [
      '<div class="kch-head"><button class="kch-x kch-back" data-i18n-title="back">', ICON.back, '</button>', ICON.backup,
      '<span class="kch-title kch-plain" data-i18n="backupTitle"></span>',
      '<button class="kch-x kch-close" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-bakbody"><p class="kch-bak-why" data-i18n="backupWhy"></p>',
      '<button type="button" class="kch-menu-btn kch-b-save"><span data-i18n="menuBackup"></span><span class="kch-mi-ico">', ICON.download, '</span></button>',
      '<p class="kch-bak-sub" data-i18n="backupSub"></p>',
      BACKUP_ONLY ? '' : '<button type="button" class="kch-menu-btn kch-b-load"><span data-i18n="menuRestore"></span><span class="kch-mi-ico">' + ICON.upload + '</span></button>',
      BACKUP_ONLY ? '' : '<p class="kch-bak-sub" data-i18n="restoreSub"></p>',
      '</div>',
    ], 'kch-anim-' + (up ? 'up' : 'down'));
    bakEl.querySelector('.kch-back').onclick = backToMenu;
    bakEl.querySelector('.kch-close').onclick = closeBackup;
    bakEl.querySelector('.kch-b-save').onclick = backupAll;
    const load = bakEl.querySelector('.kch-b-load');
    if (load) load.onclick = restoreAll;
    placeBeside(bakEl, rect, up, 300);
    document.addEventListener('pointerdown', onBakOutsidePointer, true);
  }

  function registerMenu() {
    GM_registerMenuCommand(tr('menuBackup'), backupAll);
    if (!BACKUP_ONLY) GM_registerMenuCommand(tr('menuRestore'), restoreAll);

    GM_registerMenuCommand(tr('menuToggle'), () => {
      const off = toggleChannel();
      alert(tr(off ? 'alertOff' : 'alertOn', { slug: channelSlug() }) + '\n' + tr('reloadNote'));
    });

    GM_registerMenuCommand(tr('menuAddSelf'), () => {
      const v = prompt(tr('promptSelf'));
      if (v && v.trim()) {
        addSelfName(v);
        alert(tr('accountsList', { list: selfNames.join(', ') || tr('none') }));
      }
    });

    GM_registerMenuCommand(tr('menuShowSelf'), () => {
      const now = selfNames.join(', ') || tr('empty');
      if (confirm(tr('confirmClearSelf', { list: now }))) clearSelfNames();
    });

    GM_registerMenuCommand(tr('menuExport'), exportChannel);

    GM_registerMenuCommand(tr('menuDebug'), () => {
      downloadFile('kick-chat-debug.json', JSON.stringify(debugSnapshot(), null, 2), 'application/json');
    });

    GM_registerMenuCommand(tr('menuWipe'), () => {
      const slug = channelSlug();
      if (confirm(tr('confirmWipe', { slug }))) {
        wipeChannel(slug);
        closePanel();
      }
    });
  }

  // =====================================================================
  // 16. BAŞLATMA
  // =====================================================================
  function boot() {
    injectStyles();
    startObserver();
    bindUiEvents();
    registerMenu();
    try {
      GM_addValueChangeListener(TRANSCH_KEY, (name, oldV, newV, remote) => { if (remote) { prefs.trans = readMap(TRANSCH_KEY); transRefresh(); transSweep(); refreshTransPane(); } });
      GM_addValueChangeListener(TRANSSKIP_KEY, (name, oldV, newV, remote) => { if (remote) { transSkipRaw = String(newV || ''); transSweep(); refreshTransPane(); } });
      GM_addValueChangeListener(TRANSTL_KEY, (name, oldV, newV, remote) => {
        if (!remote) return;
        try { transCfg = normTransCfg(JSON.parse(newV)); } catch (e) { /* yoksay */ }
        transSweep(); refreshTransPane();
      });
      GM_addValueChangeListener(ALL_KEY, (name, oldV, newV, remote) => { if (remote) { prefs.all = readMap(ALL_KEY); refreshControlWindow(); } });
      GM_addValueChangeListener(LANG_KEY, (name, oldV, newV, remote) => { if (remote) setLanguage(newV, true); });
    } catch (e) { /* yoksay */ }
    window.addEventListener('beforeunload', () => { flush(); releaseLeader(); });
    window.addEventListener('pagehide', () => flush());
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

    // Tek zamanlayıcı: üst çubuk düğmesi her saniye, lider işareti iki saniyede bir
    let ticks = 0;
    setInterval(() => {
      ensureNavBtn();
      ensurePlayerBtn();
      maybeShowIntro();
      maybeShowNews();
      if (++ticks % 2 === 0) heartbeat();
    }, 1000);
    document.addEventListener('visibilitychange', heartbeat);

    ensureNavBtn();
    ensurePlayerBtn();
    heartbeat();

    // Sayfada zaten olan satırlar (giriş öncesi mesajlar kaydedilmez, bkz. isFresh)
    document.querySelectorAll(ROW_SEL).forEach((r) => dirtyRows.add(r));
    reconcile();
  }

  // document-start'ta çalışıyoruz (işçi kancası oynatıcıdan önce kurulsun); arayüz sayfa hazır olunca başlar
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
