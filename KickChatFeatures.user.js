// ==UserScript==
// @name         KickChatFeatures
// @namespace    https://kick.com/
// @updateURL    https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js
// @downloadURL  https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js
// @version      1.55.15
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

  // İÇİNDEKİLER — Bölüm başlığına gitmek için köşeli parantez içinde numarayı ara.
  //   01  Ayarlar ve sabitler                 17  Yanıt zinciri
  //   02  Ortak yardımcılar                   18  Favoriler
  //   03  Kanal tercihleri ve diller          19  Ayarlar ve sürüm karşılaştırması
  //   04  Depolama ve temizlik                20  Deneysel reklam engelleme
  //   05  Sekme liderliği                     21  Güncelleme, tema ve dil seçimi
  //   06  Kick mesajlarını okuma              22  Kısa rehber
  //   07  Mesaj kaydı ve tekrar kontrolü      23  Sürüm notları ve tanıtımlar
  //   08  Anlık çeviri ve taslaklar           24  Tam ekran sohbet ayarları
  //   09  Sohbet değişikliklerini izleme      25  Kick kullanıcı kartı
  //   10  Pencere durumu, temalar ve CSS      26  Kontrol paneli ve araç çubukları
  //   11  Tam ekran sohbet ve sütun modu      27  Kullanıcı tıklamaları ve kartlar
  //   12  Pop-up sohbet ve sabitli mesajlar   28  Arşiv, arama ve istatistikler
  //   13  Sohbet modları ve geçişler          29  Arayüz olayları
  //   14  Ortak pencere ve mesaj öğeleri      30  Hata ayıklama ve yedekleme
  //   15  Canlı mesaj düğmeleri               31  Tampermonkey menüsü
  //   16  Kullanıcı geçmişi paneli            32  Başlatma ve zamanlayıcılar

  // =====================================================================
  // [01] Ayarlar ve sabitler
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
  const TIPS_KEY = 'kch_feature_tips';
  const ALL_KEY = 'kch_all';            // kanal -> true (o kanalda herkesin mesajı kaydedilir; yoksa sadece kendi hesapların)
  const LEADER_KEY = 'kch_leader';      // kanal -> { id, ts, vis } (kayıt yapan sekme)
  const SELF_KEY = 'kch_self';          // eklentiyi kullananın giriş yaptığı Kick hesapları (liste)
  const FSCHAT_KEY = 'kch_fschat';      // tam ekranda sütun chat (true | false, varsayılan açık)
  const LANG_KEY = 'kch_lang';          // arayüz dili ('tr' | 'en')

  // Kick'in mesaj satırı ve kullanıcı adı butonu
  const ROW_SEL = 'div[data-index]';
  const NICK_SEL = 'button[data-prevent-expand][title], button.font-bold[title]';

  // =====================================================================
  // [02] Ortak yardımcılar
  // =====================================================================
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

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

  // Aynı metni tekrar yazmak gereksiz childList bildirimleri oluşturur.
  function setLabel(el, value) {
    const text = String(value);
    if (el.textContent !== text) el.textContent = text;
  }

  function syncSwitch(button, on) {
    button.classList.toggle('kch-off', !on);
    button.setAttribute('aria-checked', String(!!on));
    const alternate = tr(on ? 'switchOff' : 'switchOn');
    if (button.dataset.alternate !== alternate) button.dataset.alternate = alternate;
    setLabel(button.querySelector('b'), tr(on ? 'switchOn' : 'switchOff'));
  }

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
    storageInfo: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.2"/>',16,'currentColor',2),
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
  // [03] Kanal tercihleri ve diller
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
    refreshLiveTools();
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
      tourSUpd: "GitHub’daki son sürümü kontrol eder. Yeni sürüm varsa düğmeye tekrar tıklayıp Tampermonkey’de **Güncelle** seçeneğini onayla.",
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
      tourBSet: "Eklentinin görünümünü ve dilini değiştir, kayıtlarını yönet veya güncellemeleri denetle.",
      guideTheme: "Düz renklerden veya **geçişli temalardan** birini seç. Tercihin kaydedilir. Sütun ve pop-up sohbetin renkleri değişmez.",
      themeSignature: 'İmza', themeAurora: 'Kutup Işıkları', themeMidnight: 'Gece Yarısı', themeSunset: 'Gün Batımı',
      guideButtons: "Bu satıra tıklayarak üç mod arasında geçiş yapabilirsin.\n\n**Üzerine gelince** mesajın üzerinde kısa süre bekle. **Küçük ok** modunda mesajın solundaki oka tıkla. **Kapalı** modunda düğmeler görünmez.",
      tourAd: "**Reklam Engelleyici:** buradan açıp kapatabilirsin. Açıkken simge yeşil, kapalıyken kırmızı olur.",
      transEngine: "Çeviri motoru",
      transEngineTip: "Google: varsayılan. DeepL: kendi API anahtarını gir (ücretsiz plan yeter); anahtar yoksa ya da dil desteklenmiyorsa Google kullanılır. Mesajlar seçtiğin servise gönderilir.",
      transKeyPh: "DeepL API anahtarı (…:fx)",
      updCheck: "Güncellemeleri Denetle",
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
      theme: 'Tema', themeDark: 'Koyu', themeLight: 'Açık', themeOled: 'OLED',
      liveButtons: 'Sohbet mesajı düğmeleri', liveHover: 'Üzerine gelince', liveArrow: 'Küçük ok',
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
      popBlur: "Bulanıklık",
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
      introHelp: "Kısa Rehber",
      introNext: "İleri",
      introStart: "Başla",
      introSkip: "Geç",
      tipNew: "YENİ",
      tipColumnArt: "Sütun chat’e 4 geçişli tema geldi!",
      tipSkipAll: "Tümünü Geç",
      tipPalette: "Sütun chat rengini paletten seç veya HEX kodu gir.",
      tipPanelArt: "Eklenti panelleri için 4 geçişli temayı keşfet!",
      introBack: "Geri",
      tourT3: "Chat Geçmişi'ni Aç/Kapat",
      tourB0: "Sohbette bir **kullanıcı adına** tıkladığında o kişinin kayıtlı mesajlarını Kick kartının altında görebilirsin.\n\nBu rehberde sohbet araçlarını ve ayarlarını tanıyacaksın.",
      tourB1: "Eklenti panelini **bu düğmeyle** açabilirsin. Tam ekran ve tiyatro modunda düğmeyi **oynatıcı çubuğunda** bulursun.",
      tourB2: "Kayıtlarını **Chat Geçmişi** sekmesinden yönet. Sohbetin yerini **Tam Ekran Chat**, çeviri tercihlerini **Anlık Çeviri** sekmesinden ayarla.",
      tourB3: "Bulunduğun kanalda chat geçmişini kaydetmeyi açıp kapatır. Kapalıyken **hiçbir şey kaydedilmez**.",
      tourB4: "Varsayılan olarak **sadece senin mesajların** kaydedilir.\n\nDiğer kullanıcıların mesajlarını da kaydetmek için açman gerekir.",
      tourB5: "Bu kanalda kaydedilen mesajları **.txt dosyası** olarak indirir.",
      tourB6: "**Geçmiş panelinde** mesajların yanındaki **★** ile favorilediğin mesajlar, **tüm kanallardan** burada toplanır.",
      tourB7: "Bir kullanıcı adı yazıp listeden kişiyi seç. Bu kanalda kaydedilen mesajları açılır.",
      tourB8: "Sütunun yerini ve genişliğini buradan ayarla. **Chat Teması** yalnızca sütunu değiştirir. **Özel** ile renk seçebilir veya HEX kodu girebilirsin.",
      tourB9: "Listeden eklentinin dilini seç. Kick’in dili değişmez.",
      tourB10: "Bu rehberi tekrar açmak için **Ayarlar** başlığında kapatma düğmesinin yanındaki **?** simgesine tıkla.",
      tourB11: "Sohbeti videonun yanında görmek için **Sütun**, videonun üstünde yüzen bir pencere için **Pop-up** seç.",
      tourB12: "**Sütun chat:** chat, videonun yanında bir sütun olarak açılır.",
      tourB13: "**Pop-up chat:** chat, videonun üstünde yüzen cam gibi bir pencerede açılır.",
      tourB17: "Pencerenin **boyutunu**, **konumunu**, **saydamlığını** ve **bulanıklığını** ayarla. Taşımak veya yeniden boyutlandırmak için ilgili kilidi aç.",
      tourH4: "Diğer kullanıcıların mesajlarını kaydetmek depolamada daha fazla yer kaplar. Ancak yalnızca metin kaydedildiği için çok büyük bir alan tutmaz; çok kalabalık kanallarda zamanla artabilir.",
      fsWidth: "Chat genişliği",
      fsAuto: "Tam ekranda chati otomatik aç",
      columnTheme: 'Chat Teması',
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
      restoreFailed: "İşlem tamamlanamadı. Yazılan kayıt sayısı {n}/{total}.",
      backupTitle: "Yedekleme",
      backupWhy: "Kayıtların yalnızca bu tarayıcıda (Tampermonkey içinde) durur. Bilgisayarı değiştirirsen, format atarsan ya da tarayıcıyı sıfırlarsan silinir. Önceden yedek alıp saklarsan istediğin yerde geri yükleyebilirsin.",
      backupSub: "Tüm kayıtlarını, favorilerini ve ayarlarını bir .json dosyası olarak indirir.",
      restoreSub: "Aldığın yedek dosyasını seçersin, her şey geri gelir. Aynı kanallardaki kayıtların üzerine yazılır.",
      tourB14: "Kayıtların bu tarayıcıda saklanır. Bilgisayarını veya tarayıcını değiştirmeden önce **Yedekleme** bölümünden bir kopya indir.",
      tourB15: "Mesajların, favorilerin ve ayarların tek bir **JSON dosyasına** kaydedilir. Dosyayı güvenli bir yerde sakla.",
      tourB16: "Kaydettiğin **JSON dosyasını** seç. Yedekten yüklediğinde aynı kanallardaki mevcut kayıtların üzerine yazılır.",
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
      tourBSet: "Choose a theme and language, manage saved data or check for updates.",
      guideTheme: "Choose a solid or **gradient theme**. Your choice is saved for extension panels only.",
      themeSignature: 'Signature', themeAurora: 'Aurora', themeMidnight: 'Midnight', themeSunset: 'Sunset',
      guideButtons: "Hover briefly to show the buttons. Click here to switch to **Small arrow** or turn them off. In arrow mode, click the arrow beside a message to reveal the buttons.",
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
      theme: 'Theme', themeDark: 'Dark', themeLight: 'Light', themeOled: 'OLED',
      liveButtons: 'Chat message buttons', liveHover: 'Hover', liveArrow: 'Small arrow',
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
      popBlur: "Blur",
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
      tipNew: "NEW",
      tipColumnArt: "4 new gradient themes for column chat!",
      tipSkipAll: "Skip all",
      tipPalette: "Pick a column chat color or enter a HEX code.",
      tipPanelArt: "Explore 4 gradient themes for your panels!",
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
      tourB10: "Click **?** next to the close button in **Settings** to restart this guide.",
      tourB11: "Choose **how chat looks** in fullscreen here.",
      tourB12: "**Column chat:** chat opens as a column beside the video.",
      tourB13: "**Pop-up chat:** chat opens in a floating glass-like window over the video.",
      tourB17: "Set the pop-up chat's **size**, **corner**, **transparency** and **blur** here. The **lock** icons fix the size and position.",
      tourH4: "Saving other users' messages uses more storage. Since only text is saved it doesn't take up a huge amount, but it can add up over time in very busy channels.",
      fsWidth: "Chat width",
      fsAuto: "Open chat automatically in fullscreen",
      columnTheme: 'Chat theme',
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
      restoreFailed: "Operation incomplete. Records written {n}/{total}.",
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
      tourBSet: "Escolha o tema e o idioma, gerencie os dados ou verifique atualizações.",
      guideTheme: "Escolha uma cor sólida ou um **degradê**. A escolha fica salva apenas para os painéis da extensão.",
      themeSignature: 'Assinatura', themeAurora: 'Aurora', themeMidnight: 'Meia-noite', themeSunset: 'Pôr do sol',
      guideButtons: "Passe o mouse brevemente para ver os botões. Clique aqui para desativá-los ou exibi-los ao clicar na seta ao lado da mensagem.",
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
      theme: 'Tema', themeDark: 'Escuro', themeLight: 'Claro', themeOled: 'OLED',
      liveButtons: 'Botões de mensagem', liveHover: 'Ao passar o mouse', liveArrow: 'Seta pequena',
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
      popBlur: "Desfoque",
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
      tipNew: "NOVO",
      tipColumnArt: "4 novos temas em degradê para o chat em coluna!",
      tipSkipAll: "Pular tudo",
      tipPalette: "Escolha a cor do chat em coluna ou digite um código HEX.",
      tipPanelArt: "Conheça 4 temas em degradê para os painéis!",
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
      tourB10: "Clique em **?** ao lado do botão de fechar nas **Configurações** para reiniciar o guia.",
      tourB11: "Escolha aqui **como o chat aparece** em tela cheia.",
      tourB12: "**Chat em coluna:** o chat abre como uma coluna ao lado do vídeo.",
      tourB13: "**Chat pop-up:** o chat abre em uma janela flutuante, tipo vidro, sobre o vídeo.",
      tourB17: "Ajuste aqui **tamanho**, **canto**, **transparência** e **desfoque** do chat pop-up. Os ícones de **cadeado** fixam tamanho e posição.",
      tourH4: "Salvar as mensagens de outros usuários usa mais armazenamento. Como só texto é salvo, não ocupa tanto espaço, mas pode crescer com o tempo em canais muito movimentados.",
      fsWidth: "Largura do chat",
      fsAuto: "Abrir o chat automaticamente em tela cheia",
      columnTheme: 'Tema do chat',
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
      restoreFailed: "Operação incompleta. Registros gravados {n}/{total}.",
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
      tourBSet: "Wähle Design und Sprache, verwalte Daten oder prüfe auf Updates.",
      guideTheme: "Wähle eine Farbe oder einen **Farbverlauf**. Die Auswahl wird nur für die Erweiterungsfenster gespeichert.",
      themeSignature: 'Signatur', themeAurora: 'Polarlicht', themeMidnight: 'Mitternacht', themeSunset: 'Sonnenuntergang',
      guideButtons: "Zeige kurz auf die Nachricht. Hier kannst du die Schaltflächen ausschalten oder per Klick auf den kleinen Pfeil neben der Nachricht einblenden.",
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
      theme: 'Design', themeDark: 'Dunkel', themeLight: 'Hell', themeOled: 'OLED',
      liveButtons: 'Chat-Schaltflächen', liveHover: 'Bei Mauszeigerkontakt', liveArrow: 'Kleiner Pfeil',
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
      popBlur: "Unschärfe",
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
      tipNew: "NEU",
      tipColumnArt: "4 neue Farbverläufe für den Spaltenchat!",
      tipSkipAll: "Alle überspringen",
      tipPalette: "Wähle eine Farbe für den Spaltenchat oder gib einen HEX-Code ein.",
      tipPanelArt: "Entdecke 4 Farbverläufe für deine Menüs!",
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
      tourB10: "Mit **?** neben der Schließen-Schaltfläche in den **Einstellungen** startest du die Tour erneut.",
      tourB11: "Wähle hier, **wie der Chat** im Vollbild **aussieht**.",
      tourB12: "**Spalten-Chat:** Der Chat öffnet sich als Spalte neben dem Video.",
      tourB13: "**Pop-up-Chat:** Der Chat öffnet sich in einem schwebenden, glasartigen Fenster über dem Video.",
      tourB17: "Stelle hier **Größe**, **Ecke**, **Transparenz** und **Unschärfe** des Pop-up-Chats ein. Die **Schloss**-Symbole fixieren Größe und Position.",
      tourH4: "Das Speichern der Nachrichten anderer Nutzer braucht mehr Speicher. Da nur Text gespeichert wird, ist das nicht riesig, kann sich in sehr belebten Kanälen aber mit der Zeit summieren.",
      fsWidth: "Chat-Breite",
      fsAuto: "Chat im Vollbild automatisch öffnen",
      columnTheme: 'Chat-Design',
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
      restoreFailed: "Vorgang unvollständig. Gespeicherte Einträge {n}/{total}.",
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
      tourBSet: "Choisissez le thème et la langue, gérez vos données ou recherchez des mises à jour.",
      guideTheme: "Choisissez une couleur unie ou un **dégradé**. Ce choix est enregistré pour les panneaux de l’extension uniquement.",
      themeSignature: 'Signature', themeAurora: 'Aurore boréale', themeMidnight: 'Minuit', themeSunset: 'Coucher de soleil',
      guideButtons: "Survolez brièvement le message. Cliquez ici pour désactiver les boutons ou les afficher en cliquant sur la flèche à côté du message.",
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
      theme: 'Thème', themeDark: 'Sombre', themeLight: 'Clair', themeOled: 'OLED',
      liveButtons: 'Boutons des messages', liveHover: 'Au survol', liveArrow: 'Petite flèche',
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
      popBlur: "Flou",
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
      tipNew: "NOUVEAU",
      tipColumnArt: "4 nouveaux dégradés pour le chat en colonne !",
      tipSkipAll: "Tout passer",
      tipPalette: "Choisis la couleur du chat en colonne ou saisis un code HEX.",
      tipPanelArt: "Découvre 4 dégradés pour tes panneaux !",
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
      tourB10: "Cliquez sur **?** près du bouton de fermeture des **Réglages** pour relancer le guide.",
      tourB11: "Choisis ici **l’apparence du chat** en plein écran.",
      tourB12: "**Chat en colonne :** le chat s’ouvre en colonne à côté de la vidéo.",
      tourB13: "**Chat pop-up :** le chat s’ouvre dans une fenêtre flottante façon verre au-dessus de la vidéo.",
      tourB17: "Règle ici la **taille**, le **coin**, la **transparence** et le **flou** du chat pop-up. Les icônes de **cadenas** verrouillent la taille et la position.",
      tourH4: "Enregistrer les messages des autres utilisateurs utilise plus de stockage. Comme seul le texte est enregistré, cela reste modeste, mais cela peut s’accumuler avec le temps sur les chaînes très actives.",
      fsWidth: "Largeur du chat",
      fsAuto: "Ouvrir le chat automatiquement en plein écran",
      columnTheme: 'Thème du chat',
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
      restoreFailed: "Opération incomplète. Enregistrements écrits {n}/{total}.",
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
      tourBSet: "Scegli tema e lingua, gestisci i dati o cerca aggiornamenti.",
      guideTheme: "Scegli un colore uniforme o una **sfumatura**. La scelta viene salvata solo per i pannelli dell’estensione.",
      themeSignature: 'Firma', themeAurora: 'Aurora', themeMidnight: 'Mezzanotte', themeSunset: 'Tramonto',
      guideButtons: "Passa brevemente sul messaggio. Qui puoi disattivare i pulsanti o mostrarli facendo clic sulla freccia accanto al messaggio.",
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
      theme: 'Tema', themeDark: 'Scuro', themeLight: 'Chiaro', themeOled: 'OLED',
      liveButtons: 'Pulsanti dei messaggi', liveHover: 'Al passaggio del mouse', liveArrow: 'Freccia piccola',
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
      popBlur: "Sfocatura",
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
      tipNew: "NOVITÀ",
      tipColumnArt: "4 nuove sfumature per la chat a colonna!",
      tipSkipAll: "Salta tutto",
      tipPalette: "Scegli il colore della chat a colonna o inserisci un codice HEX.",
      tipPanelArt: "Scopri 4 sfumature per i pannelli!",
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
      tourB10: "Premi **?** accanto al pulsante di chiusura nelle **Impostazioni** per riavviare la guida.",
      tourB11: "Scegli qui **come appare la chat** a schermo intero.",
      tourB12: "**Chat a colonna:** la chat si apre come colonna accanto al video.",
      tourB13: "**Chat pop-up:** la chat si apre in una finestra mobile effetto vetro sopra il video.",
      tourB17: "Imposta qui **dimensione**, **angolo**, **trasparenza** e **sfocatura** della chat pop-up. Le icone del **lucchetto** bloccano dimensione e posizione.",
      tourH4: "Salvare i messaggi degli altri utenti usa più spazio. Poiché viene salvato solo testo, non è enorme, ma nei canali molto affollati può crescere nel tempo.",
      fsWidth: "Larghezza della chat",
      fsAuto: "Apri la chat automaticamente a schermo intero",
      columnTheme: 'Tema della chat',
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
      restoreFailed: "Operazione incompleta. Record scritti {n}/{total}.",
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
      tourBSet: "テーマと言語の変更、データの管理、更新の確認ができます。",
      guideTheme: "単色または**グラデーション**を選択できます。設定は拡張機能のパネルにのみ適用され、保存されます。",
      themeSignature: 'シグネチャー', themeAurora: 'オーロラ', themeMidnight: '真夜中', themeSunset: '夕焼け',
      guideButtons: "メッセージに少しカーソルを合わせるとボタンが表示されます。ここで非表示にするか、横の矢印をクリックして表示する方式に変更できます。",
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
      theme: 'テーマ', themeDark: 'ダーク', themeLight: 'ライト', themeOled: 'OLED',
      liveButtons: 'チャットメッセージのボタン', liveHover: 'マウスを重ねる', liveArrow: '小さな矢印',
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
      popBlur: "ぼかし",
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
      tipNew: "新着",
      tipColumnArt: "カラムチャットに4種類のグラデーションが登場！",
      tipSkipAll: "すべてスキップ",
      tipPalette: "カラムチャットの色をパレットやHEXコードで指定できます。",
      tipPanelArt: "パネルのグラデーションテーマを4種類から選べます！",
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
      tourB10: "**設定**の閉じるボタンの隣にある **?** からガイドを再開できます。",
      tourB11: "全画面での**チャットの表示形式**をここで選びます。",
      tourB12: "**縦列チャット：**チャットが動画の横に縦列で開きます。",
      tourB13: "**ポップアップチャット：**チャットが動画の上に、ガラスのような浮かぶウィンドウで開きます。",
      tourB17: "ポップアップチャットの**サイズ**、**位置（隅）**、**透明度**、**ぼかし**をここで設定します。**鍵**アイコンでサイズと位置を固定できます。",
      tourH4: "他のユーザーのメッセージも保存すると、その分ストレージを使います。保存されるのはテキストだけなので大きな容量にはなりませんが、非常に活発なチャンネルでは時間とともに増えることがあります。",
      fsWidth: "チャットの幅",
      fsAuto: "全画面で自動的にチャットを開く",
      columnTheme: 'チャットのテーマ',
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
      restoreFailed: "処理が完了しませんでした。書き込み済み {n}/{total} 件。",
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
  Object.assign(I18N.tr, {
    "arSearch": "Tüm kanallarda ara",
    "arStats": "İstatistikler",
    "arContext": "Konuşma bağlamı",
    "arAll": "Tüm kanallar",
    "arFindChannel": "Kanal ara…",
    "arNick": "Kullanıcı",
    "arFrom": "Başlangıç",
    "arTo": "Bitiş",
    "arReplies": "Yalnızca yanıtlar",
    "arFav": "Yalnızca favoriler",
    "arGo": "Ara",
    "arMore": "Daha fazla",
    "arNotice": "Yalnızca kayıtlı mesajlar • Öncesi ve sonrası en fazla 10 mesaj",
    "arOld": "En eski mesaj",
    "arSaved": "Son başarılı yazma",
    "arBackup": "Son yedek oluşturma",
    "arSize": "Tahmini boyut (JSON)",
    "arRead": "Okunamayan kanal",
    "arActive": "Kayıt açık",
    "arOther": "Diğer sekme kaydediyor",
    "arOff": "Kayıt kapalı",
    "arFail": "Kayıt hatası",
    "arWait": "Kayıt beklemede",
    "arDebug": "Hata Ayıklama",
    "arDates": "Tarih aralığını kontrol et",
    "arChannel": "Kanal",
    "arTotal": "Toplam",
    "arLoading": "Taranıyor…",
    "arPending": "Yazma bekleniyor",
    "arSelf": "Yalnızca kendi hesapların",
    "arMessages": "Mesajlar"
  });
  Object.assign(I18N.en, {
    "arSearch": "Search all channels",
    "arStats": "Storage and statistics",
    "arContext": "Conversation context",
    "arAll": "All channels",
    "arFindChannel": "Search channels…",
    "arNick": "Username",
    "arFrom": "From",
    "arTo": "To",
    "arReplies": "Replies only",
    "arFav": "Favorites only",
    "arGo": "Search",
    "arMore": "Show more",
    "arNotice": "Saved messages only • Up to 10 before and after",
    "arOld": "Oldest message",
    "arSaved": "Last successful write",
    "arBackup": "Last backup created",
    "arSize": "Estimated size (JSON)",
    "arRead": "Unreadable channels",
    "arActive": "Recording enabled",
    "arOther": "Another tab is recording",
    "arOff": "Recording off",
    "arFail": "Recording error",
    "arWait": "Standby",
    "arDebug": "Debug log",
    "arDates": "Check the date range",
    "arChannel": "Channel",
    "arTotal": "Total",
    "arLoading": "Scanning…",
    "arPending": "Pending write",
    "arSelf": "Your accounts only",
    "arMessages": "Messages"
  });
  Object.assign(I18N.pt, {
    "arSearch": "Pesquisar em todos os canais",
    "arStats": "Armazenamento e estatísticas",
    "arContext": "Contexto da conversa",
    "arAll": "Todos os canais",
    "arFindChannel": "Pesquisar canais…",
    "arNick": "Usuário",
    "arFrom": "De",
    "arTo": "Até",
    "arReplies": "Só respostas",
    "arFav": "Só favoritos",
    "arGo": "Pesquisar",
    "arMore": "Ver mais",
    "arNotice": "Mensagens salvas • Até 10 antes e depois",
    "arOld": "Mensagem mais antiga",
    "arSaved": "Última gravação",
    "arBackup": "Último backup",
    "arSize": "Tamanho estimado (JSON)",
    "arRead": "Canais ilegíveis",
    "arActive": "Registro ativo",
    "arOther": "Outra aba registra",
    "arOff": "Registro desativado",
    "arFail": "Erro de registro",
    "arWait": "Em espera",
    "arDebug": "Log de depuração",
    "arDates": "Confira as datas",
    "arChannel": "Canal",
    "arTotal": "Total",
    "arLoading": "Buscando…",
    "arPending": "Gravação pendente",
    "arSelf": "Só suas contas",
    "arMessages": "Mensagens"
  });
  Object.assign(I18N.de, {
    "arSearch": "Alle Kanäle durchsuchen",
    "arStats": "Speicher und Statistik",
    "arContext": "Gesprächskontext",
    "arAll": "Alle Kanäle",
    "arFindChannel": "Kanäle suchen…",
    "arNick": "Benutzer",
    "arFrom": "Von",
    "arTo": "Bis",
    "arReplies": "Nur Antworten",
    "arFav": "Nur Favoriten",
    "arGo": "Suchen",
    "arMore": "Mehr anzeigen",
    "arNotice": "Gespeicherte Nachrichten • Bis zu 10 davor und danach",
    "arOld": "Älteste Nachricht",
    "arSaved": "Zuletzt gespeichert",
    "arBackup": "Letzte Sicherung",
    "arSize": "Geschätzte Größe (JSON)",
    "arRead": "Nicht lesbare Kanäle",
    "arActive": "Aufzeichnung aktiv",
    "arOther": "Anderer Tab zeichnet auf",
    "arOff": "Aufzeichnung aus",
    "arFail": "Speicherfehler",
    "arWait": "Wartet",
    "arDebug": "Debug-Protokoll",
    "arDates": "Zeitraum prüfen",
    "arChannel": "Kanal",
    "arTotal": "Gesamt",
    "arLoading": "Suche…",
    "arPending": "Speichern ausstehend",
    "arSelf": "Nur eigene Konten",
    "arMessages": "Nachrichten"
  });
  Object.assign(I18N.fr, {
    "arSearch": "Rechercher dans tous les canaux",
    "arStats": "Stockage et statistiques",
    "arContext": "Contexte du message",
    "arAll": "Tous les canaux",
    "arFindChannel": "Rechercher un canal…",
    "arNick": "Utilisateur",
    "arFrom": "Du",
    "arTo": "Au",
    "arReplies": "Réponses seules",
    "arFav": "Favoris seuls",
    "arGo": "Rechercher",
    "arMore": "Voir plus",
    "arNotice": "Messages enregistrés • Jusqu’à 10 avant et après",
    "arOld": "Plus ancien message",
    "arSaved": "Dernière écriture",
    "arBackup": "Dernière sauvegarde",
    "arSize": "Taille estimée (JSON)",
    "arRead": "Canaux illisibles",
    "arActive": "Enregistrement actif",
    "arOther": "Un autre onglet enregistre",
    "arOff": "Enregistrement désactivé",
    "arFail": "Erreur d’écriture",
    "arWait": "En attente",
    "arDebug": "Journal de débogage",
    "arDates": "Vérifier les dates",
    "arChannel": "Canal",
    "arTotal": "Total",
    "arLoading": "Recherche…",
    "arPending": "Écriture en attente",
    "arSelf": "Vos comptes uniquement",
    "arMessages": "Messages"
  });
  Object.assign(I18N.it, {
    "arSearch": "Cerca in tutti i canali",
    "arStats": "Spazio e statistiche",
    "arContext": "Contesto del messaggio",
    "arAll": "Tutti i canali",
    "arFindChannel": "Cerca canali…",
    "arNick": "Utente",
    "arFrom": "Dal",
    "arTo": "Al",
    "arReplies": "Solo risposte",
    "arFav": "Solo preferiti",
    "arGo": "Cerca",
    "arMore": "Mostra altro",
    "arNotice": "Messaggi salvati • Fino a 10 prima e dopo",
    "arOld": "Messaggio più vecchio",
    "arSaved": "Ultima scrittura",
    "arBackup": "Ultimo backup",
    "arSize": "Dimensione stimata (JSON)",
    "arRead": "Canali illeggibili",
    "arActive": "Registrazione attiva",
    "arOther": "Registra un’altra scheda",
    "arOff": "Registrazione disattivata",
    "arFail": "Errore di registrazione",
    "arWait": "In attesa",
    "arDebug": "Registro di debug",
    "arDates": "Controlla le date",
    "arChannel": "Canale",
    "arTotal": "Totale",
    "arLoading": "Ricerca…",
    "arPending": "Scrittura in attesa",
    "arSelf": "Solo i tuoi account",
    "arMessages": "Messaggi"
  });
  Object.assign(I18N.ja, {
    "arSearch": "全チャンネルを検索",
    "arStats": "ストレージと統計",
    "arContext": "会話の前後",
    "arAll": "全チャンネル",
    "arFindChannel": "チャンネルを検索…",
    "arNick": "ユーザー名",
    "arFrom": "開始日",
    "arTo": "終了日",
    "arReplies": "返信のみ",
    "arFav": "お気に入りのみ",
    "arGo": "検索",
    "arMore": "さらに表示",
    "arNotice": "保存済みのメッセージのみ • 前後各10件まで",
    "arOld": "最初のメッセージ",
    "arSaved": "最終書き込み",
    "arBackup": "最終バックアップ",
    "arSize": "推定サイズ (JSON)",
    "arRead": "読み込みエラー",
    "arActive": "記録有効",
    "arOther": "別のタブで記録中",
    "arOff": "記録オフ",
    "arFail": "記録エラー",
    "arWait": "待機中",
    "arDebug": "デバッグログ",
    "arDates": "日付を確認してください",
    "arChannel": "チャンネル",
    "arTotal": "合計",
    "arLoading": "検索中…",
    "arPending": "書き込み待ち",
    "arSelf": "自分のアカウントのみ",
    "arMessages": "メッセージ"
  });
  Object.assign(I18N.tr, {
    "txGo": "Çevir",
    "txDraft": "Göndermeden önce çevir",
    "txApply": "Sohbete aktar",
    "txWrite": "Mesajını yaz…",
    "txChange": "Sohbet kutusu değişti. Çeviriyi kopyalayabilirsin.",
    "txAuto": "Otomatik çeviri",
    "txExcept": "Hariç tutulan diller",
    "txNote": "Dil tespiti için metin servise gider. Seçili dillerde otomatik çeviri gösterilmez.",
    "txReply": "Yanıtlanan mesajı da çevir",
    "txSame": "Çeviri gerekmiyor",
    "txPanel": "Panel dili",
    "txPreview": "Önizleme",
    "txCopy": "Çeviriyi kopyala",
    "txGuide": "Panel dilini kullan veya listeden farklı bir hedef dil seç."
  });
  Object.assign(I18N.en, {
    "txGo": "Translate",
    "txDraft": "Translate before sending",
    "txApply": "Insert into chat",
    "txWrite": "Write a message…",
    "txChange": "The chat box changed. You can copy the translation.",
    "txAuto": "Auto-translate",
    "txExcept": "Excluded languages",
    "txNote": "Text goes to the service for detection. Automatic translations are hidden for selected languages.",
    "txReply": "Translate quoted messages",
    "txSame": "No translation needed",
    "txPanel": "Interface language",
    "txPreview": "Preview",
    "txCopy": "Copy translation",
    "txGuide": "Use the interface language or choose another target language."
  });
  Object.assign(I18N.pt, {
    "txGo": "Traduzir",
    "txDraft": "Traduzir antes de enviar",
    "txApply": "Inserir no chat",
    "txWrite": "Escreva uma mensagem…",
    "txChange": "O campo mudou. Copie a tradução.",
    "txAuto": "Tradução automática",
    "txExcept": "Idiomas excluídos",
    "txNote": "O serviço recebe o texto para detectar o idioma. As traduções automáticas ficam ocultas nos idiomas selecionados.",
    "txReply": "Traduzir a mensagem citada",
    "txSame": "Tradução desnecessária",
    "txPanel": "Idioma do painel",
    "txPreview": "Prévia",
    "txCopy": "Copiar tradução",
    "txGuide": "Use o idioma do painel ou escolha outro idioma de destino."
  });
  Object.assign(I18N.de, {
    "txGo": "Übersetzen",
    "txDraft": "Vor dem Senden übersetzen",
    "txApply": "In den Chat einfügen",
    "txWrite": "Nachricht schreiben…",
    "txChange": "Das Eingabefeld hat sich geändert. Kopiere die Übersetzung.",
    "txAuto": "Automatisch übersetzen",
    "txExcept": "Ausgeschlossene Sprachen",
    "txNote": "Der Dienst erhält den Text zur Spracherkennung. Automatische Übersetzungen für gewählte Sprachen werden ausgeblendet.",
    "txReply": "Zitierte Nachricht übersetzen",
    "txSame": "Keine Übersetzung nötig",
    "txPanel": "Sprache der Oberfläche",
    "txPreview": "Vorschau",
    "txCopy": "Übersetzung kopieren",
    "txGuide": "Verwende die Sprache der Oberfläche oder wähle eine andere Zielsprache."
  });
  Object.assign(I18N.fr, {
    "txGo": "Traduire",
    "txDraft": "Traduire avant envoi",
    "txApply": "Insérer dans le chat",
    "txWrite": "Écrire un message…",
    "txChange": "La saisie a changé. Copiez la traduction.",
    "txAuto": "Traduction automatique",
    "txExcept": "Langues exclues",
    "txNote": "Le service reçoit le texte pour détecter la langue. Les traductions automatiques sont masquées pour les langues choisies.",
    "txReply": "Traduire le message cité",
    "txSame": "Traduction inutile",
    "txPanel": "Langue du panneau",
    "txPreview": "Aperçu",
    "txCopy": "Copier la traduction",
    "txGuide": "Utilisez la langue du panneau ou choisissez une autre langue cible."
  });
  Object.assign(I18N.it, {
    "txGo": "Traduci",
    "txDraft": "Traduci prima di inviare",
    "txApply": "Inserisci in chat",
    "txWrite": "Scrivi un messaggio…",
    "txChange": "Il campo è cambiato. Copia la traduzione.",
    "txAuto": "Traduzione automatica",
    "txExcept": "Lingue escluse",
    "txNote": "Il servizio riceve il testo per rilevare la lingua. Le traduzioni automatiche sono nascoste per le lingue selezionate.",
    "txReply": "Traduci il messaggio citato",
    "txSame": "Traduzione non necessaria",
    "txPanel": "Lingua del pannello",
    "txPreview": "Anteprima",
    "txCopy": "Copia traduzione",
    "txGuide": "Usa la lingua del pannello o scegli una lingua diversa."
  });
  Object.assign(I18N.ja, {
    "txGo": "翻訳",
    "txDraft": "送信前に翻訳",
    "txApply": "チャットに挿入",
    "txWrite": "メッセージを入力…",
    "txChange": "入力欄が変わりました。翻訳をコピーしてください。",
    "txAuto": "自動翻訳",
    "txExcept": "除外する言語",
    "txNote": "言語判定のためテキストはサービスに送信されます。選択した言語の自動翻訳は非表示になります。",
    "txReply": "引用元も翻訳する",
    "txSame": "翻訳は不要です",
    "txPanel": "パネルの言語",
    "txPreview": "プレビュー",
    "txCopy": "翻訳をコピー",
    "txGuide": "パネルの言語または別の翻訳先言語を選択します。"
  });
  Object.assign(I18N.tr, {
    "guideKeys": "Enter ile çevir · Shift+Enter ile yeni satır",
    "guideLive": "Kullanıcı adının solundaki simgelerle mesajı **kopyalayabilir**, **favorilere ekleyebilir** veya **çevirebilirsin**.",
    "guideStatus": "**Yeşil** kayıt açık, **sarı** diğer sekme kaydediyor veya kayıt beklemede, **gri** kapalı, **kırmızı** hata demek. Yazma bekleniyorsa son değişiklikler henüz kaydedilmedi.",
    "guideSearch": "Bir kelime veya kullanıcı adı yaz. Kanal listesinin üstünde adı yazarak kanalı bul. Tarih, **yanıt** ve **favori** filtrelerini birlikte kullanabilirsin.",
    "guideContext": "Sonuçtaki **bağlam simgesi** önceki ve sonraki en fazla 10’ar kayıtlı mesajı gösterir. Bir yanıtın metnine tıklarsan **yanıt zinciri** açılır. Geçmişte ve favorilerde sağ tıkla da bağlamı açabilirsin.",
    "guideFav": "Yıldızladığın mesajları tüm kanallardan burada bulursun. Yıldızı tekrar seçerek bir mesajı favorilerden çıkarabilirsin.",
    "guideTranslate": "Otomatik çeviri kapalıyken bile **çeviri simgesine** tıkla. Canlı sohbette, geçmişte, favorilerde ve arama sonuçlarında çalışır. Tekrar tıklarsan çeviri gizlenir.",
    "guideQuote": "Yanıtın hangi mesaja verildiğini anlamak için bunu aç. Alıntı ve yanıt ayrı satırlarda çevrilir.",
    "guideDraft": "Bu düğmeyi veya **Gönder** yanındaki çeviri simgesini kullan. Hedef dili seç, taslağında **Enter** ile çevir. **Shift+Enter** yeni satır açar. Önizlemeyi kontrol edip sohbete aktar. Göndermek sana kalır.",
    "guideStats": "Kanal başına mesaj ve favori sayılarını, tahmini boyutu ve son kayıt bilgilerini gör. Yedek oluşturma tarihi de burada.",
    "guideDebug": "Bir sorun olursa JSON kaydını indir. Çift kayıtta iki sekmeden de al. Dosyada **kullanıcı adları ve mesaj parçaları** olabilir. Paylaşmadan önce kontrol et.",
    "guideTitle": "Sohbetteki kısayollar"
  });
  Object.assign(I18N.en, {
    "guideKeys": "Enter to translate · Shift+Enter for a new line",
    "guideLive": "Use the icons to the left of a username to **copy**, **star** or **translate** a message.",
    "guideStatus": "**Green** means enabled, **yellow** means standby or another tab is recording, **gray** means off and **red** means an error. Pending changes are waiting to be saved.",
    "guideSearch": "Enter a keyword or username. Type in the channel picker to narrow the list. Combine dates with **replies** and **favorites** filters.",
    "guideContext": "The **context icon** shows up to 10 saved messages on either side. Click a reply to open its **thread**. In history and favorites, right-click a message for context.",
    "guideFav": "Find starred messages from every channel here. Click the star again to remove a favorite.",
    "guideTranslate": "Use the **translate icon** in live chat, history, favorites or search results even when auto-translation is off. Click again to hide the translation.",
    "guideQuote": "Enable this to see the quoted message and the reply translated on separate lines.",
    "guideDraft": "Open this tool here or next to **Send**. Choose a language. Press **Enter** to translate your draft or **Shift+Enter** for a new line. Review the preview and insert it into chat. You decide when to send.",
    "guideStats": "Check message and favorite counts per channel, estimated size, the last save and the last backup date.",
    "guideDebug": "Download a JSON log to investigate issues. For duplicates, get one from each tab. Check for **usernames and message excerpts** before sharing.",
    "guideTitle": "Chat shortcuts"
  });
  Object.assign(I18N.pt, {
    "guideKeys": "Enter para traduzir · Shift+Enter para nova linha",
    "guideLive": "Use os ícones à esquerda do nome para **copiar**, **favoritar** ou **traduzir** a mensagem.",
    "guideStatus": "**Verde** indica registro ativo, **amarelo** indica espera ou outra aba, **cinza** indica desligado e **vermelho** indica erro. Alterações pendentes ainda não foram salvas.",
    "guideSearch": "Busque texto ou usuário. Digite no seletor de canais para filtrar. Combine datas, **respostas** e **favoritos**.",
    "guideContext": "O ícone de contexto mostra até 10 mensagens salvas antes e depois. Clique numa resposta para abrir a conversa. No histórico e nos favoritos, use o botão direito para ver o contexto.",
    "guideFav": "Veja os favoritos de todos os canais. Clique na estrela novamente para remover.",
    "guideTranslate": "O ícone de tradução funciona no chat, histórico, favoritos e resultados mesmo sem tradução automática. Clique novamente para ocultar.",
    "guideQuote": "Traduza a mensagem citada e a resposta em linhas separadas.",
    "guideDraft": "Abra aqui ou ao lado de **Enviar**. Escolha o idioma. **Enter** traduz e **Shift+Enter** cria uma linha. Revise e insira no chat. Você decide quando enviar.",
    "guideStats": "Confira mensagens e favoritos por canal, tamanho estimado, última gravação e último backup.",
    "guideDebug": "Baixe o JSON. Para duplicatas, faça isso nas duas abas. Verifique **nomes e trechos das mensagens** antes de compartilhar.",
    "guideTitle": "Atalhos do chat"
  });
  Object.assign(I18N.de, {
    "guideKeys": "Enter übersetzt · Shift+Enter für eine neue Zeile",
    "guideLive": "Mit den Symbolen links vom Namen kannst du Nachrichten **kopieren**, **favorisieren** oder **übersetzen**.",
    "guideStatus": "**Grün** bedeutet aktiv, **Gelb** wartet oder ein anderer Tab zeichnet auf, **Grau** aus und **Rot** Fehler. Ausstehende Änderungen sind noch nicht gespeichert.",
    "guideSearch": "Suche nach Text oder Benutzer. Tippe im Kanalmenü, um die Liste zu filtern. Kombiniere Zeitraum, **Antworten** und **Favoriten**.",
    "guideContext": "Das Kontextsymbol zeigt bis zu 10 gespeicherte Nachrichten davor und danach. Klicke auf eine Antwort für den Verlauf. In Verlauf und Favoriten öffnet ein Rechtsklick den Kontext.",
    "guideFav": "Hier findest du Favoriten aller Kanäle. Ein weiterer Klick auf den Stern entfernt sie.",
    "guideTranslate": "Das Übersetzungssymbol funktioniert auch ohne Automatik im Chat, Verlauf, in Favoriten und Suchergebnissen. Erneut klicken zum Ausblenden.",
    "guideQuote": "Übersetze Zitat und Antwort in getrennten Zeilen.",
    "guideDraft": "Hier oder neben **Senden** öffnen. Sprache wählen. **Enter** übersetzt, **Shift+Enter** beginnt eine neue Zeile. Vorschau prüfen und in den Chat einfügen. Du sendest selbst.",
    "guideStats": "Prüfe Nachrichten und Favoriten je Kanal, geschätzte Größe, letzte Speicherung und Sicherung.",
    "guideDebug": "Bei Duplikaten lade das JSON-Protokoll aus beiden Tabs herunter. Prüfe vor dem Teilen **Namen und Nachrichtenauszüge**.",
    "guideTitle": "Chat-Kurzbefehle"
  });
  Object.assign(I18N.fr, {
    "guideKeys": "Entrée pour traduire · Maj+Entrée pour une nouvelle ligne",
    "guideLive": "Les icônes à gauche du nom permettent de **copier**, **ajouter aux favoris** ou **traduire** un message.",
    "guideStatus": "**Vert** indique un enregistrement actif, **jaune** une attente ou un autre onglet, **gris** un arrêt et **rouge** une erreur. Les modifications en attente ne sont pas encore enregistrées.",
    "guideSearch": "Cherchez un texte ou un utilisateur. Tapez dans le sélecteur de canal pour filtrer la liste. Combinez dates, **réponses** et **favoris**.",
    "guideContext": "L’icône de contexte affiche jusqu’à 10 messages enregistrés avant et après. Cliquez sur une réponse pour voir le fil. Dans l’historique et les favoris, un clic droit ouvre le contexte.",
    "guideFav": "Retrouvez ici les favoris de tous les canaux. Cliquez à nouveau sur l’étoile pour retirer un message.",
    "guideTranslate": "L’icône de traduction fonctionne dans le chat, l’historique, les favoris et les résultats, même sans traduction automatique. Cliquez à nouveau pour masquer.",
    "guideQuote": "Traduisez le message cité et la réponse sur deux lignes distinctes.",
    "guideDraft": "Ouvrez ici ou près de **Envoyer**. Sélectionnez la langue. **Entrée** traduit, **Maj+Entrée** ajoute une ligne. Vérifiez et insérez le texte dans le chat. Vous décidez de l’envoi.",
    "guideStats": "Consultez les messages et favoris par canal, la taille estimée et les dates d’écriture et de sauvegarde.",
    "guideDebug": "Pour les doublons, téléchargez le journal JSON des deux onglets. Vérifiez les **noms et extraits de messages** avant de le partager.",
    "guideTitle": "Raccourcis du chat"
  });
  Object.assign(I18N.it, {
    "guideKeys": "Invio per tradurre · Maiusc+Invio per una nuova riga",
    "guideLive": "Usa le icone a sinistra del nome per **copiare**, **aggiungere ai preferiti** o **tradurre** il messaggio.",
    "guideStatus": "**Verde** indica registrazione attiva, **giallo** attesa o un’altra scheda, **grigio** disattivata e **rosso** errore. Le modifiche in attesa non sono ancora salvate.",
    "guideSearch": "Cerca testo o utente. Digita nel selettore dei canali per filtrare la lista. Combina date, **risposte** e **preferiti**.",
    "guideContext": "L’icona del contesto mostra fino a 10 messaggi salvati prima e dopo. Clicca su una risposta per aprire la conversazione. In cronologia e preferiti usa il tasto destro per il contesto.",
    "guideFav": "Trovi qui i preferiti di tutti i canali. Clicca di nuovo sulla stella per rimuoverli.",
    "guideTranslate": "Usa l’icona di traduzione in chat, cronologia, preferiti e risultati anche con la traduzione automatica disattivata. Clicca di nuovo per nascondere.",
    "guideQuote": "Traduci il messaggio citato e la risposta su righe separate.",
    "guideDraft": "Apri qui o accanto a **Invia**. Scegli la lingua. **Invio** traduce, **Maiusc+Invio** crea una riga. Controlla e inserisci il testo in chat. Decidi tu quando inviarlo.",
    "guideStats": "Controlla messaggi e preferiti per canale, spazio stimato, ultimo salvataggio e backup.",
    "guideDebug": "Per i duplicati scarica il log JSON da entrambe le schede. Verifica **nomi ed estratti** prima di condividerlo.",
    "guideTitle": "Scorciatoie della chat"
  });
  Object.assign(I18N.ja, {
    "guideKeys": "Enter で翻訳 · Shift+Enter で改行",
    "guideLive": "ユーザー名の左のアイコンでメッセージの**コピー**、**お気に入り登録**、**翻訳**ができます。",
    "guideStatus": "**緑**は有効、**黄**は待機中または別タブで記録中、**灰色**はオフ、**赤**はエラーです。書き込み待ちの変更は未保存です。",
    "guideSearch": "本文やユーザー名で検索できます。チャンネル選択欄に入力して一覧を絞り、日付、**返信**、**お気に入り**を組み合わせます。",
    "guideContext": "前後の会話アイコンで保存済みの前後各10件を表示します。返信をクリックするとスレッドが開きます。履歴やお気に入りでは右クリックでも前後を表示できます。",
    "guideFav": "全チャンネルのお気に入りを表示します。星をもう一度押すと解除できます。",
    "guideTranslate": "自動翻訳がオフでもチャット、履歴、お気に入り、検索結果の翻訳アイコンが使えます。再度押すと非表示になります。",
    "guideQuote": "引用元と返信を別々の行に翻訳します。",
    "guideDraft": "ここか**送信**の隣から開き、言語を選びます。**Enter** で翻訳、**Shift+Enter** で改行します。確認してチャットに挿入し、自分で送信します。",
    "guideStats": "チャンネルごとのメッセージ数、お気に入り数、推定サイズ、最終保存とバックアップの日時を確認できます。",
    "guideDebug": "重複時は両方のタブで JSON ログを取得します。共有前に**ユーザー名とメッセージの抜粋**を確認してください。",
    "guideTitle": "チャットのショートカット"
  });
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
  // [04] Depolama ve temizlik
  // =====================================================================
  // slug -> { users: { nickLower: { name, color, msgs: [[zaman, mesaj, yanıtlanan, kickSaati], ...] } }, emotes: { ad: resimAdresi } }
  const storageKey = (slug) => STORAGE_PREFIX + slug;
  const cache = {};
  const dirtySlugs = new Set();
  const watchedSlugs = new Set();
  let saveTimer = null;

  // Sekmeler kanalın tamamını yazıyor. Yalnızca yerel değişiklikleri son kayda tekrar uygula.
  const pending = new Map();
  const pendingFavs = new Set();
  function latestChannel(slug, report) {
    const data = GM_getValue(storageKey(slug), null) || { users: {} };
    if (!data.users || typeof data.users !== 'object') throw new Error('Invalid channel data');
    if (!data.emotes) data.emotes = {};
    if (!Array.isArray(data.favs)) data.favs = [];
    cleanupOld(slug, data, false);
    const changes = pending.get(slug);
    if (changes) changes.forEach(apply => apply(data, report));
    return data;
  }

  // Bildirim gecikmiş olabilir. Yeni değer yerine depodaki en güncel sürümü esas al.
  function watchStorage(slug) {
    if (watchedSlugs.has(slug)) return;
    watchedSlugs.add(slug);
    try {
      GM_addValueChangeListener(storageKey(slug), (name, oldV, newV, remote) => {
        if (!remote || restoring || !newV || !newV.users) return;
        try {
          const report = { tekrar: 0 };
          cache[slug] = latestChannel(slug, report);
          dbg('uzak-kayit', { kanal: slug, bekleyen: pending.get(slug)?.length || 0, ...report });
          refreshUI(slug);
          if (favEl) renderFavs();
        } catch (e) { archiveErrors.add(slug); console.warn('[KickChatFeatures] sekme eşitlenemedi', e); }
      });
    } catch (e) { /* dinleyici yoksa sekmeler yine lider seçimiyle korunur */ }
  }

  function load(slug) {
    if (!cache[slug]) {
      watchStorage(slug);
      let data = null;
      try { data = GM_getValue(storageKey(slug), null); } catch (e) { archiveErrors.add(slug); }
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
  function cleanupOld(slug, data, save = true) {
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
    if (changed && save) scheduleSave(slug);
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

  function scheduleSave(slug, apply) {
    if (apply) {
      if (!pending.has(slug)) pending.set(slug, []);
      pending.get(slug).push(apply);
    }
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
      try {
        const report = { tekrar: 0 };
        const data = latestChannel(slug, report);
        data.kchSavedAt = Date.now();
        GM_setValue(storageKey(slug), data);
        archiveErrors.delete(slug);
        // Yerel dizi kimliklerini koru. Diğer sekmelerin yazıları watchStorage ile gelir.
        dbg('depoya-yazildi', { kanal: slug, islem: pending.get(slug)?.length || 0, ...report });
        pending.delete(slug);
        dirtySlugs.delete(slug);
        if (pendingFavs.delete(slug)) setFavCount(slug, data.favs.length);
        if (report.tekrar) {
          cache[slug] = data;
          queueMicrotask(() => refreshUI(slug));
        }
      } catch (e) { failed = true; archiveErrors.add(slug); dbg('yazma-hatasi', { kanal: slug, hata: e.name }); console.warn('[KickChatFeatures] kaydedilemedi', e); }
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
    keys.filter(k => !isSelf(k)).slice(0, keys.length - MAX_USERS).forEach(k => delete data.users[k]);
  }

  // Yeni (boş) kanal kaydında eski sürüm temizlikleri gerekmediği için bayrakları işaretli gelir
  const CLEANUP_FLAGS = ['cleanedSideChat', 'cleanedRepeats', 'cleanedDoubleText', 'cleanedDoubleText2'];

  // Kanaldaki tüm kullanıcı kayıtlarını siler (emote resimleri ve favoriler kalır)
  function wipeChannel(slug) {
    const old = load(slug);
    const fresh = { users: {}, emotes: old.emotes || {}, favs: old.favs || [] };
    CLEANUP_FLAGS.forEach((f) => { fresh[f] = true; });
    cache[slug] = fresh;
    scheduleSave(slug, data => { data.users = {}; });
  }

  // =====================================================================
  // [05] Sekme liderliği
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
      const changedChannel = hbSlug !== slug;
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
      if (nowLeader && (!leader || changedChannel)) {
        leaderSince = Date.now();
        if (!dirtySlugs.has(slug)) delete cache[slug]; // bekleyen değişiklikleri koru
        dbg('lider-oldum', { kanal: slug, gorunurluk: document.visibilityState });
        // Yeni mesaj gelmesini beklemeden, pasifken değişen satırları yeniden oku.
        queueMicrotask(() => {
          if (!leader || channelSlug() !== slug || isDisabled()) return;
          document.querySelectorAll(ROW_SEL).forEach(row => dirtyRows.add(row));
          reconcile();
        });
      } else if (!nowLeader && leader) {
        flush();
        dbg('liderlik-birakildi', { kanal: slug, gorunurluk: document.visibilityState });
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
  // [06] Kick mesajlarını okuma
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
    if (node.hasAttribute('data-kch-tr') || node.matches('.kch-live-tools, .kch-live-arrow')) return; // bizim eklediğimiz çeviri satırı mesajın parçası değil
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
  // [07] Mesaj kaydı ve tekrar kontrolü
  // =====================================================================
  // Kick'in sanal listesi satırları yeniden çizer ve yeniden numaralandırır (data-index kayar).
  // Bu yüzden bir mesajı data-index ile ya da DOM düğümüyle değil İÇERİĞİYLE tanırız:
  // kişi + Kick saati (dakika) + metin + yanıt. Her mutasyon grubundan sonra ekrandaki satırların
  // hepsi aynı anda taze okunur. Bir içerikten ekranda, daha önce kaydedilenden FAZLA satır varsa
  // sadece o fazlalık yeni mesaj sayılır (aynı kişinin art arda yazdığı aynı mesajlar da böylece korunur).
  const dirtyRows = new Set();      // son gruptan beri değişen satırlar
  const parsedRows = new WeakMap(); // satır -> { msg, K, minute, seenAt } (değişmeyen satırlar yeniden okunmaz)
  const lastKey = new WeakMap();    // satır -> { K, name, label } (aynı satırın içeriği sonradan değişirse birleştirmek için)
  const recorded = new Map();       // K -> { n: kaydedilen sayı, entries: [...], t }
  let lastPrune = Date.now();

  // Sayfa/kanal ilk açıldığında Kick, sohbetin son mesajlarını yeniden çizer. Bu anı takip ederiz.
  let loadStart = Date.now();
  let lastPath = location.pathname;
  function trackPath() {
    if (location.pathname !== lastPath) { lastPath = location.pathname; refreshLiveTools(); closeDraft(); loadStart = Date.now(); transRefresh(); transSweep(); refreshTransPane(); }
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
  function isFresh(lm, c, seenAt) {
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
    const added = [];
    list.forEach(([n, s]) => {
      if (!own(data.emotes, n) && Object.keys(data.emotes).length < MAX_EMOTES) {
        data.emotes[n] = s;
        added.push([n, s]);
      }
    });
    if (added.length) {
      scheduleSave(slug, current => {
        let count = Object.keys(current.emotes).length;
        added.forEach(([name, url]) => {
          if (count < MAX_EMOTES && !own(current.emotes, name)) {
            current.emotes[name] = url;
            count++;
          }
        });
      });
      refreshUI(slug);
    }
  }

  // Son 5 kayıttan biri, 2 saniye içinde kaydedilmiş aynı metin/yanıt ise ve saat etiketleri tam 1 dakika farklıysa etiketi günceller (eski ve yeni satırı döner)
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
      if (d === 1 || d === 1439) {
        const before = m.slice();
        m[3] = msg.timeLabel;
        return { before, row: m };
      }
    }
    return false;
  }

  // Önceden kaydedilmiş satırları zaman ve eski içerikle eşleştir. Silinmiş kayıtları geri getirme.
  function updateStoredRow(slug, key, before, row) {
    const after = row.slice();
    scheduleSave(slug, data => {
      const user = getUser(data, key);
      if (!user) return;
      const i = user.msgs.findLastIndex(m => before.every((v, j) => m[j] === v));
      if (i >= 0) user.msgs[i] = after.slice();
    });
  }

  // Yeni bir mesajı kullanıcının kayıtlarına ekler. Yenileme/devralma sonrası mükerrerse null döner.
  // Aynı göndericinin aynı saat, metin ve yanıta sahip satırlarını say.
  // Kick saati dakikadır. Günler önceki eşleşmeleri veya saatsiz satırları uzun süre eşleştirme.
  function recentMatches(rows, ref, needed = Infinity) {
    let count = 0;
    const span = ref[3] ? (FRESH_MAX_AGE_MIN + 1) * 60000 : LOAD_PHASE_MS;
    for (let i = rows.length - 1; i >= 0; i--) {
      const m = rows[i];
      if (ref[0] - m[0] > span) break;
      if (Math.abs(ref[0] - m[0]) <= span && m[1] === ref[1] &&
          (m[2] || '') === (ref[2] || '') && (m[3] || '') === (ref[3] || '')) {
        if (++count >= needed) break;
      }
    }
    return count;
  }

  function recordMessage(slug, msg, occurrence = 1) {
    const lk = ukey(msg.name);
    if (!recordsEveryone(slug) && !isSelf(lk)) return null; // varsayılan: sadece kendi hesapların
    const data = load(slug);
    const existing = getUser(data, lk);
    if (existing && msg.color) existing.color = msg.color;

    const stamp = Date.now();
    const candidate = [stamp, msg.text, msg.reply, msg.timeLabel];
    if (existing && recentMatches(existing.msgs, candidate, occurrence) >= occurrence) {
      dbg('satir-tekrari-atlandi', { kanal: slug, nick: msg.name, label: msg.timeLabel,
        sira: occurrence, devirdenSonraMs: stamp - leaderSince });
      return null;
    }

    // Aynı mesajın yerel eko satırı ile sunucu satırı art arda gelebilir ve Kick saatleri 1 dakika farklı olabilir: ikinci kez ekleme, saat etiketini güncelle
    const echo = existing && kbEchoMerge(existing.msgs, msg, Date.now());
    if (echo) {
      dbg('eko-tekrari-birlestirildi', { nick: msg.name, label: msg.timeLabel, text: msg.text.slice(0, 60) });
      updateStoredRow(slug, lk, echo.before, echo.row);
      refreshUI(slug, lk);
      return null;
    }

    const u = existing || (data.users[lk] = { name: msg.name, msgs: [] });
    u.name = msg.name;
    if (msg.color) u.color = msg.color;
    // Kayıt biçimi: [zaman, mesaj, yanıtlanan mesaj ('' ise düz mesaj), Kick'teki saat etiketi]
    const entry = candidate;
    u.msgs.push(entry);
    const limit = msgLimitFor(lk);
    if (u.msgs.length > limit) u.msgs.splice(0, u.msgs.length - limit);
    if (!existing) pruneUsers(data);
    dbg('kaydet', { nick: msg.name, label: msg.timeLabel, text: msg.text.slice(0, 60), yanit: !!msg.reply });
    const saved = entry.slice(), name = u.name, color = u.color;
    scheduleSave(slug, (current, report) => {
      const prior = getUser(current, lk);
      // Diğer sekme bekleme aralığında aynı satırı depoya yazmış olabilir.
      if (prior && recentMatches(prior.msgs, saved, occurrence) >= occurrence) {
        if (report) report.tekrar++;
        return;
      }
      const target = prior || (current.users[lk] = { name, msgs: [] });
      target.name = name;
      if (color) target.color = color;
      const rows = target.msgs;
      let pos = rows.length;
      while (pos && rows[pos - 1][0] > saved[0]) pos--;
      rows.splice(pos, 0, saved.slice());
      if (rows.length > limit) rows.splice(0, rows.length - limit);
      if (!prior) pruneUsers(current);
    });
    refreshUI(slug, lk);
    return entry;
  }

  // Ekrandaki satırları okur (değişmeyenler önbellekten) ve "girişten sonra atılmış" olanları eski -> yeni sıralı döndürür
  function readFreshRows(slug, c) {
    const items = [];
    const counts = new Map();
    let sorted = true;
    document.querySelectorAll(ROW_SEL).forEach((row) => {
      let p = parsedRows.get(row);
      if (!p || dirtyRows.has(row)) {
        let msg = null;
        try { msg = parseRow(row); } catch (e) { dbg('okuma-hatasi', { hata: String((e && e.message) || e) }); }
        p = { msg, minute: msg ? labelMinutes(msg.timeLabel) : -1, seenAt: c.t, K: msg ? [slug, msg.name, msg.timeLabel, msg.text, msg.reply].join('\u0001') : '' };
        parsedRows.set(row, p);
        if (msg) learnEmotes(slug, msg.emotes);
      }
      if (p.msg && isFresh(p.minute, c, p.seenAt)) {
        const index = parseInt(row.getAttribute('data-index'), 10);
        const idx = Number.isNaN(index) ? Infinity : index;
        if (items.length && idx < items[items.length - 1].idx) sorted = false;
        items.push({ row, msg: p.msg, K: p.K, idx });
        // Birleştirme için tüm anahtarların varlığı, kayıt için sıradaki tekrar sayısı gerekir.
        counts.set(p.K, 0);
      }
    });
    dirtyRows.clear();
    if (!sorted) items.sort((a, b) => a.idx - b.idx); // eşitlikte DOM sırası korunur
    return { items, counts };
  }

  // Aynı satırın içeriği az önce değiştiyse (örn. yanıt bilgisi geç geldi) yeni kayıt açmak yerine eskisini günceller.
  // Güncellenen kaydı döndürür, uygun değilse null.
  function mergeChangedRow(slug, prev, msg, counts, c) {
    if (prev.slug !== slug || prev.K === undefined || prev.name !== msg.name || prev.label !== msg.timeLabel || counts.has(prev.K)) return null;
    const prec = recorded.get(prev.K);
    const old = prec && prec.entries[prec.entries.length - 1];
    if (!old || c.t - old[0] >= 20000) return null;
    const before = old.slice();
    const key = ukey(msg.name);
    const user = getUser(load(slug), key);
    const live = user && user.msgs.findLast(m => before.every((v, i) => m[i] === v));
    if (!live) return null;
    live[1] = msg.text;
    live[2] = msg.reply;
    prec.entries.pop();
    prec.n = Math.max(0, prec.n - 1);
    dbg('birlestir', { nick: msg.name, label: msg.timeLabel, text: msg.text.slice(0, 60) });
    updateStoredRow(slug, key, before, live);
    refreshUI(slug, key);
    return live;
  }

  // Ekranda kaydedilenden fazla olan satırlar yeni mesajdır
  function recordNewRows(slug, items, counts, c) {
    items.forEach(({ row, msg, K }) => {
      const n = counts.get(K) + 1;
      counts.set(K, n);
      let rec = recorded.get(K);
      if (!rec) recorded.set(K, (rec = { n: 0, entries: [], t: c.t }));
      if (n > rec.n) {
        const prev = lastKey.get(row);
        const entry = (prev && prev.K !== K && mergeChangedRow(slug, prev, msg, counts, c)) || recordMessage(slug, msg, n);
        if (entry) {
          rec.entries.push(entry);
          liveRows.set(row, { slug, sig: liveSig(msg), entry });
        }
        rec.n = n;
        rec.t = c.t;
      }
      lastKey.set(row, { slug, K, name: msg.name, label: msg.timeLabel });
    });
  }

  // Eski anahtarları arada temizle (Kick saati dakika olduğu için 10 dakikadan eski içerik bir daha taze sayılmaz)
  function pruneRecorded(counts, c) {
    if (c.t - lastPrune <= 60000) return;
    lastPrune = c.t;
    recorded.forEach((rec, K) => { if (c.t - rec.t > 600000 && !counts.has(K)) recorded.delete(K); });
  }

  function reconcile() {
    try {
      trackPath();
      if (isDisabled()) { dirtyRows.clear(); return; }
      const slug = channelSlug();
      if (hbSlug !== slug) heartbeat();             // kanal değiştiyse liderliği hemen yeniden belirle
      if (liveMode === 'arrow') dirtyRows.forEach(ensureLiveArrow);
      if (!leader) { dirtyRows.clear(); return; }   // lider sekme değilsek kayıt yapma

      const c = freshCtx();
      const { items, counts } = readFreshRows(slug, c);
      recordNewRows(slug, items, counts, c);
      pruneRecorded(counts, c);
      captureErrors.delete(slug);
    } catch (e) {
      captureErrors.add(channelSlug());
      dbg('kayit-hatasi', { kanal: channelSlug(), hata: e.name });
      console.warn('[KickChatFeatures] kayıt hatası', e);
    }
  }

  // =====================================================================
  // [08] Anlık çeviri ve taslaklar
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
  const normTransCfg = v => ({
    custom: !!v.custom, lang: own(TRANS_LANGS,v.lang) ? v.lang : 'en',
    engine: v.engine === 'deepl' ? 'deepl' : 'google',
    excluded: Array.isArray(v.excluded) ? Array.from(new Set(v.excluded.filter(k=>typeof k==='string' && /^[a-z]{2,3}$/.test(k)))) : [],
    replies: v.replies === true
  });
  let transCfg = normTransCfg({});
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
      list.forEach(row=>translateRow(row,false));
    }, 150);
  }

  const transClean = (t) => t.replace(/https?:\/\/\S+/g, ' ').replace(/\s+/g, ' ').trim();
  const transWorth = (t) => (t.match(/\p{L}/gu) || []).length >= 3 && t[0] !== '!';
  const transNorm = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

  // Google veya DeepL. DeepL başarısız olduğunda Google yedeği kullanılır.
  function gReq(opts, ok, fail) {
    try {
      return GM_xmlhttpRequest(Object.assign({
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
    return gReq({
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
    if (!transStat) { setLabel(el, ''); return; }
    const key = { ok: 'engStatOk', fall: 'engStatFall', fail: 'engStatFail', nokey: 'engStatNoKey', nolang: 'engStatNoLang' }[transStat.k];
    setLabel(el, tr(key, { e: TRANS_ENGN[transStat.e] }));
    el.style.color = transStat.k === 'ok' ? 'var(--kch-accent,#53fc18)' : 'var(--kch-warning,#f5a623)';
  }
  function setTransStat(k, e) { transStat = { k, e }; updateEngStat(); }
  // Aynı motor, hedef ve metin için tüm satırlar tek isteği paylaşır.
  const txJobs = new Map();
  let txEpoch = 0;
  function transRun(job, finish) {
    const valid = () => !job.done && job.epoch === txEpoch;
    const fallback = () => {
      if (!valid()) return;
      job.handle = engGoogle(job, r => {
        if (!valid()) return;
        setTransStat(r?.t ? (job.eng === 'google' ? 'ok' : job.why || 'fall') : 'fail', job.eng);
        finish(r);
      });
    };
    if (job.eng !== 'deepl') { fallback(); return; }
    const handle = engDeepl(job, r => {
      if (!valid()) return;
      if (!r?.t) { fallback(); return; }
      setTransStat('ok',job.eng);
      finish(r);
    });
    if (handle) job.handle = handle;
  }
  function transPump() {
    while (transBusy < 3 && transQueue.length) {
      const job = transQueue.shift();
      if (job.done) continue;
      // DOM'dan çıkmış mesajlar için ağ isteği başlatma. Kalan sıra FIFO.
      if (!job.listeners.some(l => l.valid())) {
        job.done = true;
        txJobs.delete(job.key);
        continue;
      }
      transBusy++;
      const finish = res => {
        if (job.done || job.epoch !== txEpoch) return;
        job.done = true;
        transBusy--;
        txJobs.delete(job.key);
        if (res?.t) {
          if (transCache.size >= 800) transCache.delete(transCache.keys().next().value);
          transCache.set(job.key,res);
        }
        for (const l of job.listeners) {
          try { if (l.valid()) l.cb(res); } catch (e) { /* satır kaldırıldı */ }
        }
        queueMicrotask(transPump);
      };
      try { transRun(job,finish); } catch (e) { finish(null); }
    }
  }
  function transFetch(text, tl, valid, cb) {
    if (!valid()) return;
    const eng = transCfg.engine;
    const key = JSON.stringify([eng,tl,text]);
    if (transCache.has(key)) { cb(transCache.get(key)); return; }
    const active = txJobs.get(key);
    if (active) { active.listeners.push({ valid,cb }); return; }
    const job = { key,eng,text,tl,epoch:txEpoch,done:false,listeners:[{ valid,cb }] };
    txJobs.set(key,job);
    transQueue.push(job);
    if (transQueue.length > 40 && transQueue.length % 16 === 0) {
      for (let i = transQueue.length-1; i >= 0; i--) {
        const j = transQueue[i];
        j.listeners = j.listeners.filter(l => l.valid());
        if (!j.listeners.length) { txJobs.delete(j.key); transQueue.splice(i,1); }
      }
    }
    transPump();
  }
  function txReset() {
    txEpoch++;
    clearTimeout(transTimer); transTimer = 0; transRows.clear();
    for (const job of txJobs.values()) {
      job.done = true;
      try { job.handle?.abort?.(); } catch (e) {}
    }
    txJobs.clear(); transQueue.length = 0; transBusy = 0;
    transSig = new WeakMap();
    transStat = null;
    document.querySelectorAll('[data-kch-tr],.tx-render').forEach(el=>el.remove());
    if (draftWin) draftWin.invalidate();
  }
  const txBase = code => String(code || '').toLowerCase().split('-')[0];
  function txPhrase(text, target, manual, valid, cb) {
    const plain = transClean(text);
    const prot = transProtect(plain);
    const bare = prot.text.replace(TRANS_TOK,' ');
    if (!plain || (manual ? !/\p{L}/u.test(bare) : !transWorth(bare))) { cb(''); return; }
    transFetch(prot.text,target,valid,res=>{
      if (!res?.t) { cb(null); return; }
      const source = txBase(res.s);
      const translated = transRestore(res.t,prot.found);
      if (source === txBase(target) || (!manual && transCfg.excluded.includes(source)) ||
          transNorm(translated) === transNorm(plain)) cb('');
      else cb(translated);
    });
  }

  function txLines(box, text, reply, target, manual, valid) {
    const quote = transCfg.replies && reply ? splitReply(reply) : null;
    const pieces = quote ? [quote.what,text] : [text];
    const values = new Array(pieces.length);
    if (manual) box.textContent = '…';
    pieces.forEach((piece,i) => txPhrase(piece,target,manual,valid,value=>{
      if (!valid()) return;
      values[i] = value;
      const done = !values.includes(undefined);
      const sc = box.closest('#chatroom-messages');
      const bottom = sc && sc.scrollHeight-sc.clientHeight-sc.scrollTop < 80;
      box.replaceChildren();
      values.forEach((v,j)=>{
        if (!v) return;
        const isQuote = quote && j===0;
        const line = h('div',isQuote ? 'tx-quote' : '');
        if (!isQuote) line.appendChild(flagEl(target,15,10,'margin:0 5px 1px 0;vertical-align:middle'));
        line.appendChild(document.createTextNode(isQuote ? '↳ '+quote.who+': '+v : v));
        box.appendChild(line);
      });
      if (manual && !box.childNodes.length) box.textContent = !done ? '…' : tr(values.includes(null) ? 'engStatFail' : 'txSame');
      if (bottom) sc.scrollTop = sc.scrollHeight;
    }));
  }

  function rowBlock(row) {
    const btn = row.querySelector(NICK_SEL);
    if (!btn) return null;
    const prefix = btn.closest('div.max-w-full') || (btn.parentElement && btn.parentElement.parentElement);
    return prefix ? prefix.parentElement : null;
  }

  function translateRow(row, manual = false) {
    try {
      if (!row.isConnected || !TRANS_CAN) return;
      const block = rowBlock(row);
      const old = row.querySelector('[data-kch-tr]');
      if (!manual && !transOn && !old) return;
      const msg = block && parseRow(row,true);
      if (!msg) { old?.remove(); transSig.delete(row); return; }
      const sig = liveSig(msg);
      const prev = transSig.get(row);
      const same = prev && prev.sig === sig && prev.block === block;
      if (manual && old && same && old.childNodes.length) {
        old.remove();
        transSig.set(row,{sig,block,hidden:true});
        return;
      }
      if (!manual && same && (prev.hidden || (old && old === prev.box))) return;
      old?.remove();
      if (!manual && !transOn) { transSig.delete(row); return; }
      const target = transTarget(), epoch = txEpoch;
      const box = h('div','');
      box.setAttribute('data-kch-tr',manual ? 'manual' : 'auto');
      const state = { sig,block,box };
      transSig.set(row,state);
      block.appendChild(box);
      const valid = () => {
        if (epoch !== txEpoch || !box.isConnected || (!manual && !transOn) ||
            target !== transTarget() || transSig.get(row) !== state) return false;
        try {
          const cur = parseRow(row,true);
          return !!cur && liveSig(cur) === sig;
        } catch (e) { return false; }
      };
      txLines(box,msg.plain || '',msg.reply,target,manual,valid);
    } catch (e) { /* Kick satırı yeniden oluşturdu */ }
  }
  function transSweep() {
    txReset();
    if (transOn) transSchedule(document.querySelectorAll(ROW_SEL));
  }

  const txGlyph = svgIcon('<path d="M2 5h12M8 2v3M12 5c-1 5-4 9-10 12M4 9c1 3 3 5 6 7M12 22l5-13 5 13M14 18h6"/>',16,'currentColor',1.8);
  function txButton(action, label = 'txGo') {
    const btn = h('button','tx-icon');
    btn.type = 'button';
    btn.innerHTML = txGlyph;
    btn.title = tr(label);
    btn.setAttribute('aria-label',btn.title);
    btn.onclick = e => { e.preventDefault(); e.stopPropagation(); action(); };
    return btn;
  }
  function txHistory(row, text, reply, host = row) {
    if (!TRANS_CAN) return;
    const btn = txButton(()=>{
      const old = row.querySelector(':scope > .tx-render');
      if (old) { old.remove(); return; }
      const box = h('div','tx-render');
      box.onclick = e=>e.stopPropagation();
      row.appendChild(box);
      const epoch = txEpoch, target = transTarget();
      txLines(box,text,reply,target,true,()=>box.isConnected && epoch===txEpoch && target===transTarget());
    });
    host.appendChild(btn);
  }

  // ---- Gönderilmemiş mesajın çevirisi ----
  // Taslak yalnızca kullanıcının Çevir komutunda servise gider. Gönderme işlemi yok.
  let draftWin = null, lastDraftLang = '';
  const txEditor = () => document.querySelector(
    '#chatroom-footer [contenteditable="true"],#chatroom-footer textarea,#chatroom-input [contenteditable="true"],#chatroom-input[contenteditable="true"],#channel-chatroom [contenteditable="true"][role="textbox"],#channel-chatroom [data-lexical-editor="true"]');
  const txRead = el => !el ? '' : el.tagName === 'TEXTAREA' ? el.value : el.innerText || '';
  function closeDraft() { if (draftWin) draftWin.remove(); draftWin = null; }
  function anchorDraft(win, trigger) {
    let last = '';
    function position() {
      if (draftWin !== win || !win.isConnected) return;
      if (!trigger.isConnected) trigger = document.getElementById('kch-draft-trigger');
      if (!trigger) { closeDraft(); return; }
      const r = trigger.getBoundingClientRect();
      const room = trigger.closest('#chatroom-footer') || trigger.closest('#channel-chatroom');
      const bounds = room && room.getBoundingClientRect();
      const edge = 8, gap = 6;
      const width = Math.min(innerWidth - edge*2, 390, bounds && bounds.width >= 260 ? bounds.width - 2*edge : 390);
      const center = r.left + r.width/2;
      let x = center - width/2;
      if (bounds && bounds.width >= width+2*edge) {
        x = Math.max(bounds.left+edge,Math.min(x,bounds.right-edge-width));
      }
      const left = Math.round(Math.max(edge,Math.min(x,innerWidth-edge-width)));
      const bottom = Math.round(Math.max(edge,innerHeight-r.top+gap));
      const available = innerHeight-bottom-edge;
      const above = available >= 155 || available >= innerHeight-r.bottom-gap-edge;
      const top = Math.round(r.bottom+gap);
      const height = Math.max(60,above ? available : innerHeight-top-edge);
      const signature = [left,bottom,top,width,height,above].join('/');
      if (signature !== last) {
        last = signature;
        Object.assign(win.style,{
          transform:'none',boxSizing:'border-box',width:width+'px',left:left+'px',
          top:above?'auto':top+'px',bottom:above?bottom+'px':'auto',maxHeight:height+'px'
        });
      }
      requestAnimationFrame(position);
    }
    position();
  }
  function openDraft(trigger = null) {
    if (draftWin) { closeDraft(); return; }
    const editor = txEditor(), original = txRead(editor), path = location.pathname;
    const win = draftWin = createWindow('kch-draft',[
      '<div class="kch-head">',txGlyph,'<span class="kch-title" data-i18n="txDraft"></span>',
      '<button type="button" class="kch-close kch-x" data-i18n-title="close">',ICON.close,'</button></div>',
      '<div class="tx-body"><textarea rows="3" data-i18n-ph="txWrite"></textarea>',
      '<div class="tx-small" data-i18n="guideKeys"></div>',
      '<div class="tx-actions"><select data-i18n-title="transTarget"></select><button type="button" class="tx-primary" data-i18n="txGo"></button></div>',
      '<div class="tx-status" role="status"></div><textarea class="tx-output" rows="3" data-i18n-ph="txPreview" readonly></textarea>',
      '<div class="tx-actions"><button type="button" class="tx-copy" data-i18n="txCopy"></button><button type="button" class="tx-apply tx-primary" data-i18n="txApply"></button></div>',
      '<div class="tx-small" data-i18n="transEngineTip"></div></div>']);
    const pick = s => win.querySelector(s);
    const input = pick('textarea'), out = pick('.tx-output'), langPick = pick('select');
    const go = pick('.tx-primary'), copy = pick('.tx-copy'), apply = pick('.tx-apply'), status = pick('.tx-status');
    Object.entries(TRANS_LANGS).forEach(([k,v]) => langPick.add(new Option(v,k)));
    langPick.value = lastDraftLang || (transTarget()==='en' ? 'tr' : 'en');
    input.value = original;
    let revision = 0;
    win.invalidate = () => {
      revision++;
      status.textContent = out.value = '';
      copy.disabled = apply.disabled = true;
      go.disabled = !input.value.trim();
    };
    win.invalidate();
    input.oninput = win.invalidate;
    input.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey ||
          e.isComposing || e.keyCode === 229) return;
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat && !go.disabled && input.value.trim()) go.click();
    });
    langPick.onchange = win.invalidate;
    pick('.kch-close').onclick = closeDraft;
    win.addEventListener('keydown',e=>e.stopPropagation());
    win.addEventListener('keyup',e=>e.stopPropagation());
    go.onclick = ()=>{
      win.invalidate();
      const rev = revision, target = lastDraftLang = langPick.value;
      const epoch = txEpoch;
      const valid = () => draftWin === win && rev === revision && epoch === txEpoch && location.pathname===path;
      const raw = input.value.trim();
      if (!raw) return;
      status.textContent = '…';
      go.disabled = true;
      // Bağlantılar, etiketler ve korunan sözcükler çeviri sonucunda geri eklenir.
      const urls = [];
      const protectedText = transProtect(raw.replace(/(?:https?:\/\/|www\.)\S+/gi, v=>{ urls.push(v); return 'KCFURL'+(urls.length-1)+'END'; }));
      transFetch(protectedText.text,target,valid,res=>{
        go.disabled = false;
        if (!res?.t) { status.textContent = tr('engStatFail'); return; }
        const value = transRestore(res.t,protectedText.found).replace(/KCFURL(\d+)END/gi,(m,i)=>urls[i] || m);
        if (!value || urls.some(url=>!value.includes(url)) || protectedText.found.some(word=>!value.includes(word))) { status.textContent = tr('engStatFail'); return; }
        out.value = value;
        copy.disabled = false;
        apply.disabled = !editor || !editor.isConnected || txRead(editor)!==original;
        status.textContent = tr(apply.disabled ? 'txChange' : 'txPreview');
      });
    };
    copy.onclick = ()=>{ if (out.value) { copyText(out.value); status.textContent = tr('copied'); } };
    apply.onclick = ()=>{
      if (!out.value || !editor || editor!==txEditor() || !editor.isConnected || txRead(editor)!==original ||
          location.pathname!==path || editor.querySelector('img,[contenteditable="false"],[data-mention]')) {
        status.textContent = tr('txChange'); return;
      }
      try {
        editor.focus();
        if (editor.tagName==='TEXTAREA') {
          if (editor.maxLength>=0 && out.value.length>editor.maxLength) throw Error();
          Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(editor,out.value);
          editor.dispatchEvent(new Event('input',{bubbles:true}));
        } else {
          const selection = window.getSelection(), range = document.createRange();
          range.selectNodeContents(editor);
          selection.removeAllRanges(); selection.addRange(range);
          document.execCommand('insertText',false,out.value);
          selection.collapseToEnd();
        }
        requestAnimationFrame(()=>{
          if (draftWin!==win) return;
          if (txRead(editor).trim()===out.value.trim()) closeDraft();
          else status.textContent = tr('txChange');
        });
      } catch (e) { status.textContent = tr('txChange'); }
    };
    if (trigger) anchorDraft(win,trigger);
    input.focus({preventScroll:true});
    input.setSelectionRange(input.value.length,input.value.length);
  }
  function mountDraft() {
    if (!TRANS_CAN) return;
    const old = document.getElementById('kch-draft-trigger');
    const send = document.getElementById('send-message-button');
    if (!send?.parentElement || noChannel()) { old?.remove(); return; }
    const btn = old || txButton(() => openDraft(btn), 'txDraft');
    if (!old) {
      btn.id = 'kch-draft-trigger';
      btn.onmousedown = e => e.preventDefault();
    }
    const title = tr('txDraft');
    if (btn.title !== title) {
      btn.title = title;
      btn.setAttribute('aria-label', title);
    }
    if (btn.nextElementSibling !== send) send.before(btn);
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
    syncSwitch(sw, transOn);
    sw.disabled = !TRANS_CAN || noChannel();
    const find = s => ctrlEl.querySelector(s);
    const target = find('.tx-target');
    const autoLabel = tr('txPanel')+' · '+(TRANS_LANGS[lang] || lang);
    if (target.options[0].textContent!==autoLabel) target.options[0].textContent = autoLabel;
    const flag = find('.tx-flag');
    if (flag.dataset.code!==transTarget()) {
      flag.dataset.code = transTarget();
      flag.replaceChildren(flagEl(transTarget(),16,11));
    }
    const code = transCfg.custom ? transCfg.lang : '';
    if (target.value !== code) target.value = code;
    const engine = find('.tx-engine');
    if (engine.value!==transCfg.engine) engine.value = transCfg.engine;
    setLabel(find('.kch-qt-custom'), tr('txGuide'));
    setLabel(find('.kch-qt-eng'), tr('transEngineTip'));
    find('.tx-reply input').checked = transCfg.replies;
    find('.tx-compose').disabled = !TRANS_CAN;
    const field = find('.tx-words input');
    if (document.activeElement!==field) field.value = transSkipRaw;
    const dk = find('.kch-deeplkey');
    dk.style.display = transCfg.engine==='deepl' ? '' : 'none';
    if (document.activeElement!==dk) dk.value = transKey;
    setLabel(find('.tx-count'), transCfg.excluded.length || '');
    setLabel(find('.tx-word-count'), transSkipRaw.split(/[,;\n]/).filter(w=>w.trim()).length || '');
    ctrlEl.querySelectorAll('.tx-langs input').forEach(el=>{ el.checked = transCfg.excluded.includes(el.value); });
    updateEngStat();
  }

  // =====================================================================
  // [09] Sohbet değişikliklerini izleme
  // =====================================================================
  function markRow(node) {
    if (!(node instanceof Element)) return;
    const r = node.closest(ROW_SEL);
    if (r) dirtyRows.add(r);
  }

  function markRowsIn(node) {
    if (!(node instanceof Element)) return;
    markRow(node);
    if (node.childElementCount) node.querySelectorAll(ROW_SEL).forEach((r) => dirtyRows.add(r));
  }

  function startObserver() {
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.target instanceof Element && m.target.closest('[data-kch-tr]')) continue;
        if (liveBar && liveBar.bar.contains(m.target)) continue;
        if (m.type === 'childList' && m.addedNodes.length + m.removedNodes.length === 1) {
          const changed = m.addedNodes[0] || m.removedNodes[0];
          if (changed.nodeType === 1 && changed.matches('.kch-live-tools, .kch-live-arrow')) continue;
        }
        if (m.type === 'childList' && (m.addedNodes.length || m.removedNodes.length) &&
          Array.prototype.every.call(m.addedNodes, isTransNode) && Array.prototype.every.call(m.removedNodes, isTransNode)) continue; // sadece çeviri satırı eklendi/silindi
        if (m.type === 'characterData' && m.target.parentElement && m.target.parentElement.closest('[data-kch-tr]')) continue;
        if (m.type === 'childList') {
          if (m.target instanceof Element && m.target.hasAttribute('data-island')) {
            const removed = Array.from(m.removedNodes).find(node => node.nodeType === 1 && node.hasAttribute('data-activities'));
            syncActivityIcon(m.target, removed);
          }
          m.addedNodes.forEach(markRowsIn);
          markRow(m.target);
        } else if (m.type === 'characterData') {
          markRow(m.target.parentElement);
        }
      }
      syncActiveTools();
      if (dirtyRows.size) {
        const rows = [];
        for (const row of dirtyRows) if (transOn || transSig.has(row)) rows.push(row);
        reconcile();
        if (rows.length) transSchedule(rows);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  // =====================================================================
  // [10] Pencere durumu, temalar ve CSS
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

  // ---- Tema seçimi ----
  const THEME_KEY = 'kch_theme';
  const THEME_LABELS = {
    dark: 'themeDark', light: 'themeLight', oled: 'themeOled',
    signature: 'themeSignature', aurora: 'themeAurora', midnight: 'themeMidnight', sunset: 'themeSunset',
  };
  const THEMES = Object.keys(THEME_LABELS);
  const isGradient = name => own(THEME_LABELS, name) && !['dark', 'light', 'oled'].includes(name);
  let theme = 'dark';

  // Kick sayfa kökünü yenilese de tema eklentinin kendi pencerelerinde kalır.
  function styleWindow(win) {
    win.dataset.kchTheme = theme;
    win.toggleAttribute('data-kch-gradient', isGradient(theme));
  }

  function applyTheme(value) {
    theme = THEMES.includes(value) ? value : 'dark';
    document.querySelectorAll('.kch-root').forEach(styleWindow);
    document.querySelectorAll('#kch-themes [data-theme-choice]').forEach(updateThemeChoice);
    const label = document.querySelector('#kch-settings .kch-s-theme .kch-valbtn');
    if (label) {
      label.dataset.i18n = THEME_LABELS[theme];
      label.textContent = tr(label.dataset.i18n);
    }
  }

  // ---- Stil kuralları ----
  const css = `
    /* Koyu temada her kuralın önceki rengi korunur. */
    .kch-root[data-kch-theme="light"]{
      --kch-bg:#fff;--kch-surface:#f4f6f8;--kch-field:#fff;--kch-raised:#e8edf1;--kch-hover:#e1e7ec;
      --kch-line:#cbd2da;--kch-text:#14191e;--kch-secondary:#394552;--kch-muted:#56616e;
      --kch-accent:#116c2d;--kch-onaccent:#fff;--kch-selected:#d9f5df;--kch-warning:#976000;
      --kch-alert:#fff0ef;--kch-alertline:#f0bdb9;--kch-danger:#b52632;--kch-link:#135db3;--kch-purple:#6941ae;
      --kch-scheme:light;--kch-scroll:#919ca8;--kch-shadow:rgba(17,24,39,.2)
    }
    .kch-root[data-kch-theme="oled"]{
      --kch-bg:#000;--kch-surface:#000;--kch-field:#000;--kch-raised:#101010;--kch-hover:#181818;
      --kch-line:#353535;--kch-text:#fff;--kch-secondary:#c7c7c7;--kch-muted:#a0a0a0;--kch-selected:#0b2811
    }
    .kch-root[data-kch-theme="light"] svg[stroke="#53fc18"]{stroke:var(--kch-accent)}
    .kch-root[data-kch-theme="light"]{color-scheme:light}
    .kch-root[data-kch-theme="light"] .kch-nick-color{filter:brightness(.55)}
    #kch-settings .kch-s-tour{width:24px;height:24px;padding:3px;justify-content:center;flex:none;border-radius:50%}
    #kch-settings .kch-s-theme .kch-valbtn{display:inline-flex;align-items:center;gap:6px}
    #kch-settings .kch-s-theme .kch-valbtn::after{content:"›";font-size:15px;line-height:1}
    #kch-themes{width:260px}
    #kch-themes .kch-setbody{overflow-y:auto;min-height:0}
    #kch-themes .kch-uitem{padding:8px 10px;border:1px solid var(--kch-line,#3a3a3d);border-radius:6px;flex:none}
    #kch-themes .kch-cur{border-color:currentColor;background:var(--kch-selected,#233824)}
    #kch-themes .kch-uitem::before{content:"";width:14px;height:14px;border-radius:50%;background:#18181b;border:1px solid #85858b}
    #kch-themes [data-theme-choice="light"]::before{background:#fff}
    #kch-themes [data-theme-choice="oled"]::before{background:#000}
    #kch-themes .kch-ucount{margin-left:auto}
    #kch-settings .kch-s-theme .kch-valbtn::before{content:"";width:10px;height:10px;border-radius:50%;background:var(--kch-bg,#18181b);border:1px solid currentColor}
    /* Geçişler yalnızca eklenti pencerelerinde kullanılır. */
    .kch-root[data-kch-theme="signature"],#kch-themes [data-theme-choice="signature"],[data-kch-column-art="signature"]{
      --kch-panel-art:radial-gradient(ellipse at 0 0,#42ff001c,transparent 56%),radial-gradient(ellipse at 100% 100%,#ac42ff26,transparent 62%),#121216;
      --kch-start:#65ff34;--kch-end:#bc5eff;--kch-highlight:#71f74a}
    .kch-root[data-kch-theme="aurora"],#kch-themes [data-theme-choice="aurora"],[data-kch-column-art="aurora"]{
      --kch-panel-art:linear-gradient(145deg,#172d29,#151620 50%,#352046);
      --kch-start:#4cebb5;--kch-end:#bc5eff;--kch-highlight:#71f74a}
    .kch-root[data-kch-theme="midnight"],#kch-themes [data-theme-choice="midnight"],[data-kch-column-art="midnight"]{
      --kch-panel-art:linear-gradient(145deg,#102c4b,#101828 50%,#2b1b49);
      --kch-start:#50baff;--kch-end:#a071ff;--kch-highlight:#84ceff}
    .kch-root[data-kch-theme="sunset"],#kch-themes [data-theme-choice="sunset"],[data-kch-column-art="sunset"]{
      --kch-panel-art:linear-gradient(145deg,#421b32,#21151e 51%,#462919);
      --kch-start:#ff668e;--kch-end:#ffa45b;--kch-highlight:#ffba83}
    .kch-root[data-kch-gradient]{
      --kch-accent:var(--kch-highlight);--kch-bg:#111117;--kch-surface:#ffffff08;--kch-line:#ffffff1a;--kch-hover:#ffffff14;
      --kch-raised:#ffffff0f;--kch-muted:#a9a7b5;--kch-secondary:#c6c4cd;
      --kch-selected:color-mix(in srgb,var(--kch-accent) 12%,transparent)}
    .kch-root[data-kch-gradient]:not(#kch-intro),#kch-intro[data-kch-gradient] .kch-tip{
      background:var(--kch-panel-art);border-radius:12px;border-color:#ffffff21}
    .kch-root[data-kch-gradient] .kch-head{
      background:linear-gradient(90deg,color-mix(in srgb,var(--kch-start) 48%,transparent),transparent,color-mix(in srgb,var(--kch-end) 60%,transparent)) center bottom / calc(100% - 20px) 1px no-repeat}
    .kch-root[data-kch-gradient] .kch-menu-btn{border-radius:8px}
    .kch-root[data-kch-gradient] .kch-menu-btn:focus-visible{outline:1px solid var(--kch-accent);outline-offset:-1px}
    .kch-root[data-kch-gradient] :is(.kch-qtip,.ka-form select){--kch-surface:#20202a;--kch-raised:#30303a}
    .kch-root[data-kch-gradient] svg[stroke="#53fc18"]{stroke:var(--kch-accent)}
    .kch-root[data-kch-gradient] .kch-valbtn{background:#080a1055}
    #kch-settings[data-kch-gradient] .kch-s-theme .kch-valbtn::before,
    #kch-themes .kch-gradient-choice::before{
      background:linear-gradient(135deg,var(--kch-start),var(--kch-end));border:0}
    .kch-adhud{position:fixed;z-index:2147483646;pointer-events:none;max-width:min(60vw,420px);padding:4px 8px;border-radius:6px;background:rgba(0,0,0,.38);color:rgba(255,255,255,.88);font:600 11px/1.35 system-ui,sans-serif;text-align:right;white-space:pre-line;text-shadow:0 1px 2px rgba(0,0,0,.8)}
    .kch-adhud.kch-hot{background:rgba(255,160,0,.5);color:#fff}
    /* Kapalı ok tek başına 14px yer kaplar. Gecikmeli modda boşluk sadece açılınca eklenir. */
    div[data-index] :has(> .kch-live-arrow),div[data-index]:has(> .kch-live-arrow){
      --kch-arrow-space:14px;position:relative;box-sizing:border-box;padding-left:14px}
    div[data-index] :has(> .kch-live-tools),div[data-index]:has(> .kch-live-tools){
      position:relative;box-sizing:border-box;padding-left:calc(${TRANS_CAN ? 62 : 42}px + var(--kch-arrow-space,0px))}
    .kch-live-tools,.kch-live-arrow{position:absolute;height:1lh;display:flex;align-items:center;
      font-size:14px;user-select:none;background:none;box-shadow:none}
    .kch-live-tools{left:var(--kch-arrow-space,0px);gap:1px;white-space:nowrap}
    button.kch-live-arrow{left:0;width:14px;padding:0;border:0;justify-content:center;cursor:pointer;color:#999da6}
    button.kch-live-arrow:hover,button.kch-live-arrow[aria-expanded="true"]{color:#53fc18}
    .kch-live-arrow svg{width:11px;height:11px;pointer-events:none}
    .kch-live-arrow[aria-expanded="true"] svg{transform:rotate(180deg)}
    .kch-live-tools>button{display:inline-grid;place-items:center;position:static;cursor:pointer;
      color:#b9bec5;background:transparent;box-shadow:none;opacity:1;border:0;padding:0;margin:0;
      width:18px;height:18px;font:inherit;line-height:1;vertical-align:middle}
    .kch-live-tools>button:hover{color:#fff;background:transparent}
    .kch-live-tools>.kch-star:hover,.kch-live-tools>.kch-star.kch-on{color:#f5c518}
    .kch-live-tools svg{display:block;width:1em;height:1em;pointer-events:none}
    .kch-root{position:fixed;z-index:2147483647;display:flex;flex-direction:column;max-width:calc(100vw - 16px);
      background:var(--kch-bg,#18181b);color:var(--kch-text,#efeff1);border:1px solid var(--kch-line,#3a3a3d);border-radius:8px;box-shadow:0 8px 28px var(--kch-shadow,rgba(0,0,0,.6));
      font:13px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;overflow:hidden}
    #kch-panel{width:320px;max-height:320px}
    .kch-root .kch-jump{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);width:28px;height:28px;box-sizing:border-box;border-radius:50%;
      border:2px solid var(--kch-accent,#53fc18);background:var(--kch-bg,#000)!important;color:var(--kch-accent,#53fc18);display:none;align-items:center;justify-content:center;
      cursor:pointer;padding:0;box-shadow:0 0 0 3px var(--kch-shadow,rgba(0,0,0,.6)),0 2px 10px rgba(0,0,0,.8)}
    .kch-root .kch-jump svg{position:absolute;left:50%;top:50%;margin:0;transform:translate(-50%,-50%)}
    .kch-root .kch-jump:hover{background:var(--kch-accent,#53fc18)!important;color:#000}
    #kch-chain{width:300px;max-height:340px}
    /* Şeffaf sohbet sütununun arkasında oynatıcının siyahı yerine Kick'in sayfa zemini görünsün. */
    [data-kch-fs] > [data-kch-unit]{background-color:var(--color-surface-bg-lowest,#090b0f);--kch-column-radius:18px 0 0 18px}
    [data-kch-unit][data-kch-tone]{
      --color-surface-bg-lowest:var(--kch-column-bg);
      --color-surface-bg-default:color-mix(in srgb,var(--kch-column-bg),var(--color-surface-fg-default) 6%);
      --color-surface-bg-highest:color-mix(in srgb,var(--kch-column-bg),var(--color-surface-fg-default) 11%);
      --color-surface-bg-overlay:var(--color-surface-bg-highest);
      --color-surface-bg-overlay-highest:var(--color-surface-bg-default);
      --color-surface-fg-subtle:var(--color-surface-fg-default);
      --color-surface-fg-nontext:var(--color-surface-fg-default);
    }
    [data-kch-unit][data-kch-tone="dark"]{
      --kch-ink:#fff;--color-surface-fg-default:var(--kch-ink);--color-surface-bg-sunken:#0003;
      --kch-footer-bg:color-mix(in srgb,var(--kch-column-bg),black 22%);
      --kch-input-bg:color-mix(in srgb,var(--kch-column-bg),black 44%)}
    [data-kch-unit][data-kch-tone="light"]{
      --kch-ink:#000;--color-surface-fg-default:var(--kch-ink);--color-surface-bg-sunken:#0000000d;--color-surface-fg-brand:#146631;color-scheme:light;
      --kch-footer-bg:color-mix(in srgb,var(--kch-column-bg),black 9%);
      --kch-input-bg:color-mix(in srgb,var(--kch-column-bg),white 55%)}
    [data-kch-tone] #channel-chatroom{background-color:var(--kch-column-bg)}
    [data-kch-unit][data-kch-column-art],[data-kch-unit][data-kch-column-art] #channel-chatroom{
      background:var(--kch-panel-art)!important}
    #kch-fsset .kch-swatch[data-kch-column-art]{background:linear-gradient(135deg,var(--kch-start),var(--kch-end));border:0}
    #kch-fsset .kch-column-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
    #kch-fsset .kch-column-grid .kch-column-choice{gap:6px;padding:7px 8px;white-space:normal;text-align:left;overflow-wrap:anywhere}
    #kch-fsset .kch-menu:has(.kch-color-chip[aria-expanded=true]) .kch-column-grid{display:none}
    /* Kick, sohbet başlığı ve sıralama kartı için ayrı yüzeyler kullanıyor. */
    [data-kch-tone] #channel-chatroom [data-island]{
      background-color:var(--color-surface-bg-default)!important;color:var(--color-surface-fg-default)!important}
    [data-kch-tone] #channel-chatroom [data-island] [data-leaderboard]{
      background-color:var(--color-surface-bg-highest)!important;
      color:var(--color-surface-fg-default)!important}
    [data-kch-tone] #channel-chatroom [data-island] :is([data-header],[data-header] h2,[data-header] button,[data-leaderboard] [data-toggle]){
      color:var(--kch-ink)!important}
    [data-kch-tone="light"] #channel-chatroom [data-leaderboard] [data-toggle] :is(span,svg){color:var(--kch-ink)!important}
    [data-kch-tone] #channel-chatroom,[data-kch-tone] #chatroom-messages,[data-kch-tone] #chatroom-footer,
    [data-kch-tone] #chatroom-messages [data-index] .max-w-full ~ span:not([style*="color"]),
    [data-kch-tone] #chatroom-footer [contenteditable],[data-kch-tone] .kch-live-tools>button:not(.kch-on),
    [data-kch-tone] .kch-live-arrow,[data-kch-tone] .tx-render{color:var(--color-surface-fg-default)}
    [data-kch-tone="light"] #chatroom-messages button[title][style*="color"]{filter:brightness(.55)}
    /* Emote satırı ve yazı kutusu, açık ve doygun zeminlerde de ayrı görünsün. */
    [data-kch-tone] #channel-chatroom #chatroom-footer{
      background-color:var(--kch-footer-bg)!important;
      box-shadow:inset 0 1px color-mix(in srgb,var(--kch-ink) 22%,transparent)}
    [data-kch-tone] #chatroom-footer #chat-input-wrapper{
      background-color:var(--kch-input-bg)!important;color:var(--kch-ink)!important;
      outline:1px solid color-mix(in srgb,var(--kch-ink) 42%,transparent)}
    [data-kch-tone] #chatroom-footer #chat-input-wrapper:focus-within{outline:2px solid var(--kch-ink)}
    [data-kch-tone] #chatroom-footer #chat-input-wrapper :is(.editor-input,.editor-paragraph,button,.editor-input ~ .pointer-events-none),
    [data-kch-tone] #chatroom-footer :is(#kch-draft-trigger,button.bg-transparent,button:not([id]) > svg,span.text-xs,.text-white:not(#send-message-button,#send-message-button *)){
      color:var(--kch-ink)!important;caret-color:var(--kch-ink)}
    [data-kch-tone] #chatroom-footer #chat-input-wrapper .editor-input ~ .pointer-events-none{opacity:.82}
    [data-kch-tone] #chatroom-footer svg[fill="#A8ADB3" i]{fill:var(--kch-ink)}
    [data-kch-tone="light"] #chatroom-footer button:not(#send-message-button):not([data-variant="solid"]) :is(span,svg){
      color:var(--kch-ink)!important}
    [data-kch-fs][data-kch-side="left"] > [data-kch-unit]{--kch-column-radius:0 18px 18px 0}
    [data-kch-fs] > [data-kch-unit],[data-kch-fs] > [data-kch-unit] #channel-chatroom{border-radius:var(--kch-column-radius)}
    [data-kch-fs] > [data-kch-unit].header-space{padding-top:0!important}
    [data-kch-fs] > video{flex:1 1 0!important;min-width:0!important;width:auto!important}
    [data-kch-fs] > [data-kch-ovl],[data-kch-fs] > .absolute{right:var(--kch-chat-w,0px)!important}
    [data-kch-fs] > [data-kch-unit] #channel-chatroom{opacity:1!important;flex:none!important;width:var(--kch-fs-w,var(--chat-width,331px))!important}
    [data-kch-fs][data-kch-side="left"] > [data-kch-unit]{order:-1}
    [data-kch-fs][data-kch-side="left"] > [data-kch-ovl],[data-kch-fs][data-kch-side="left"] > .absolute{left:var(--kch-chat-w,0px)!important;right:0!important}
    [data-kch-fs][data-kch-side="left"] > .kch-fsopen{left:12px;right:auto;top:12px}
    /* Kick'in iç paneli de seçilen sütun genişliğini izlesin. */
    [data-kch-fs] > [data-kch-unit] #channel-chatroom > div{width:100%!important;max-width:100%!important;min-width:0!important}
    [data-kch-fs][data-kch-side="left"] #channel-chatroom :is([data-header],.contents > div:first-child):has(> button svg[data-ds-icon="CollapseRight"]){flex-direction:row-reverse}
    [data-kch-fs][data-kch-side="left"] #channel-chatroom :is([data-header],.contents > div:first-child):has(> button svg[data-ds-icon="CollapseRight"]) > button.ml-auto{margin-left:0!important;margin-right:auto!important}
    [data-kch-fs][data-kch-side="left"] #channel-chatroom svg[data-ds-icon="CollapseRight"]{transform:scaleX(-1)}
    [data-kch-fs="off"] > [data-kch-unit]{width:0!important;overflow:hidden;visibility:hidden;pointer-events:none;transition:width .25s ease,visibility 0s linear .25s}
    [data-kch-fs][data-kch-anim] > [data-kch-unit]{overflow:hidden}
    [data-kch-fs][data-kch-side="left"] > [data-kch-unit] [class*="right-[calc(100%+8px)]"]{left:calc(100% + 8px)!important;right:auto!important}
    .kch-fsopen{position:fixed;top:var(--kch-hudb,12px);right:12px;z-index:2147483000;width:36px;height:36px;box-sizing:border-box;border-radius:8px;
      border:1px solid var(--kch-line,#3a3a3d);background:var(--kch-bg,rgba(24,24,27,.92));color:var(--kch-text,#efeff1);display:none;align-items:center;justify-content:center;cursor:pointer;padding:0}
    .kch-fsopen{transition:opacity .3s ease}
    [data-kch-fs] #user-identity,[data-kch-fs] [data-radix-popper-content-wrapper]{z-index:2147483000!important}
    [data-kch-fs] > [data-kch-unit] > *{transition:transform .25s ease}
    [data-kch-fs][data-kch-slide="right"] > [data-kch-unit] > *{transform:translateX(100%)}
    [data-kch-fs][data-kch-slide="left"] > [data-kch-unit] > *{transform:translateX(-100%)}
    [data-kch-fs][data-kch-notrans] > [data-kch-unit] > *{transition:none!important}
    [data-kch-fs][data-kch-slide] > .kch-fsopen{display:none!important}
    .kch-fsopen:hover{color:var(--kch-accent,#53fc18);border-color:var(--kch-accent,#53fc18)}
    [data-kch-pop="off"] > .kch-fsopen{display:flex}
    [data-kch-pop].cursor-none > .kch-fsopen{opacity:0;pointer-events:none}
    [data-kch-pop] #user-identity,[data-kch-pop] [data-radix-popper-content-wrapper]{z-index:2147483000!important}
    [data-kch-pop] > [data-kch-popunit]{position:absolute!important;left:var(--kch-px,12px);top:var(--kch-py,40%);width:var(--kch-pw,350px)!important;height:var(--kch-ph,440px)!important;
      max-width:none!important;min-width:0!important;flex:none!important;box-sizing:border-box;margin:0!important;padding:8px 0 0!important;z-index:100000;border-radius:18px;overflow:hidden;
      background:rgba(18,18,22,var(--kch-pa,.45));-webkit-backdrop-filter:blur(var(--kch-pb,14px)) saturate(1.5);backdrop-filter:blur(var(--kch-pb,14px)) saturate(1.5);
      border:1px solid rgba(255,255,255,.2);box-shadow:0 10px 40px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.25);
      transform:none;transition:opacity .22s ease,transform .22s ease,left .3s ease,top .3s ease,width .3s ease,height .3s ease,visibility 0s}
    [data-kch-pop][data-kch-pop-clear] > [data-kch-popunit]{border-color:transparent;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
    [data-kch-pop] > [data-kch-popunit] div:not([role="dialog"]):not([role="dialog"] *):not([class*="calc(100%+8px)"]):not([class*="calc(100%+8px)"] *):not([id$="-panel"]):not([id$="-panel"] *):not([data-testid="pinned-message-modal"]):not([data-testid="pinned-message-modal"] *):not([data-activities] *):not([data-detail],[data-detail] *):not(.z-absolute.overflow-hidden):not(.z-absolute.overflow-hidden *){background-color:transparent!important;background-image:none!important}
    [data-kch-pop] > [data-kch-popunit] #chat-expandable-panels-outlet *,[data-kch-pop] > [data-kch-popunit] [data-testid="pinned-message-modal"] *{text-shadow:none}
    [data-kch-pop] > [data-kch-popunit] #channel-chatroom > div{width:100%!important;max-width:100%!important;min-width:0!important}
    [data-kch-pop] > [data-kch-popunit] #chatroom-messages{scrollbar-width:thin!important;scrollbar-color:rgba(255,255,255,.35) transparent!important}
    [data-kch-pop] > [data-kch-popunit] #chatroom-messages:hover{scrollbar-color:rgba(255,255,255,.65) transparent!important}
    [data-kch-pop] > [data-kch-popunit] [data-testid="pinned-message-modal"]{max-height:50vh;overflow-y:auto}
    [data-kch-pop] > [data-kch-popunit] [data-testid="pinned-message-content"]{-webkit-line-clamp:unset!important;line-clamp:unset!important;display:block!important;overflow:visible!important}
    [data-kch-pop].cursor-none > [data-kch-popunit]{top:var(--kch-pyi,var(--kch-py,40%))}
    [data-kch-pop] > [data-kch-popunit] #channel-chatroom{width:100%!important;height:100%!important;opacity:1!important;flex:1 1 auto!important;text-shadow:0 1px 3px rgba(0,0,0,.6)}
    /* Yeni Kick düzeninde ilk çocuk, mesaj listesini ve yazı alanını da içeriyor. */
    [data-kch-popunit] #channel-chatroom > div > .contents > div:first-child:not(:has(#chatroom-messages,#chatroom-footer,button[data-activity],[data-detail])):has(svg[data-ds-icon="CollapseRight"]),
    [data-kch-popunit] #channel-chatroom [data-header]:has(svg[data-ds-icon="CollapseRight"]):not(:has(#chatroom-messages,#chatroom-footer,button[data-activity],[data-detail])){display:none!important}
    [data-kch-popunit] #channel-chatroom [data-island] > [data-display]:has(button[data-toggle] svg[data-ds-icon^="ResultHexagon"]),
    [data-kch-popunit] #channel-chatroom div:has(> button[aria-label="Expand leaderboard"]):not(:has(#chatroom-messages,#chatroom-footer)){display:none!important}
    [data-kch-popunit] #channel-chatroom [data-island]:has(> [data-header]){margin-block:0!important;padding-block:0!important}
    /* Raptiye ve küçük etkinlik sayacı aynı satırda, mesajların üstünde dursun.
       İpucunun data-expanded durumu raptiyeyi yerinden oynatmasın. */
    [data-kch-popunit] #channel-chatroom [data-island]:not([data-off],[data-away]):has(> [data-header] button[data-activity],> [data-minimised-row] button):not(:has(> [data-detail],> [data-activities],> button[data-handle][aria-expanded="true"],[data-alert],[data-waiting],> [data-display]:not([data-header]) [data-expanded]:not([data-scope]))){
      position:absolute!important;inset:0 var(--kch-activity-right,8px) auto auto!important;z-index:6;container-type:normal!important;
      display:flex!important;flex-flow:row nowrap!important;align-items:center!important;justify-content:flex-end!important;
      width:max-content!important;max-width:calc(100% - 16px)!important;height:auto!important;min-height:0!important;
      margin:0!important;padding:0!important;gap:4px!important;border-radius:16px;
      background:transparent!important;backdrop-filter:none!important;box-shadow:none!important;
      transition:none!important;animation:none!important}
    [data-kch-pop][data-kch-resize] > [data-kch-popunit]{--kch-activity-right:28px}
    [data-kch-popunit] #channel-chatroom [data-island]:not(:has(> [data-detail])) > [data-header]:has(button[data-activity]){
      display:flex!important;justify-content:flex-end;align-items:center;padding:0!important;gap:4px;min-height:0!important}
    [data-kch-popunit] #channel-chatroom [data-island]:has(> [data-detail]) > [data-header],
    [data-kch-popunit] #channel-chatroom [data-island] :is([data-header],[data-header] *):has(button[data-activity]) > :not(button[data-activity],:has(button[data-activity])){
      display:none!important}
    [data-kch-popunit] #channel-chatroom [data-island] > [data-header] button[data-activity]{
      display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;
      width:30px!important;height:30px!important;min-width:30px;padding:0!important;flex:none;transform:none!important;scale:none!important;
      border-radius:50%;background:rgba(22,24,28,.82)!important;color:#fff!important;text-shadow:none}
    [data-kch-popunit] #channel-chatroom :is([data-header] button[data-activity],[data-minimised-row] > button[data-kch-activity]):is(:hover,:focus-visible){
      background:#34383e!important;outline:2px solid #fff;outline-offset:-2px}
    /* Kart içeriği kayarken geri düğmesi erişilebilir kalsın. */
    [data-kch-popunit] #channel-chatroom [data-island]:not([data-off],[data-away]):has(> [data-detail] :is([data-detail-header="pinned_message"],[data-testid="pinned-message-content"],[data-detail-header="poll"],[data-detail-header="prediction"])){
      flex:none!important;height:auto!important;min-height:0!important;max-height:none!important;gap:0!important}
    [data-kch-popunit] #channel-chatroom [data-island] > [data-detail]:has(:is([data-detail-header="pinned_message"],[data-testid="pinned-message-content"],[data-detail-header="poll"],[data-detail-header="prediction"])){
      flex:none!important;height:auto!important;min-height:0!important;box-sizing:border-box;
      max-height:var(--kch-detail-limit,clamp(96px,calc(var(--kch-ph,440px) * .42),220px))!important;
      overflow-y:auto!important;overscroll-behavior:contain;scroll-padding-top:36px;
      background:var(--color-surface-bg-default,#191b1f);border-radius:12px;text-shadow:none;overflow-wrap:anywhere}
    [data-kch-popunit] #channel-chatroom [data-detail]:has([data-detail-header="poll"],[data-detail-header="prediction"]){
      --kch-detail-limit:clamp(96px,calc(var(--kch-ph,440px) * .55),300px)}
    [data-kch-popunit] #channel-chatroom [data-detail] :is([aria-labelledby="island-detail-title-pinned_message"],[aria-labelledby="island-detail-title-poll"],[aria-labelledby="island-detail-title-prediction"],[data-scroll-list]:has([data-testid="pinned-message-content"])){
      flex:none!important;height:auto!important;min-height:0!important;max-height:none!important;
      contain:none!important;overflow:visible!important}
    [data-kch-popunit] #channel-chatroom [data-detail] :is([data-detail-header="pinned_message"],[data-detail-header="poll"],[data-detail-header="prediction"]){
      flex:none!important;position:sticky;top:0;z-index:1;background:var(--color-surface-bg-default,#191b1f)}
    /* Özet listesini sınırla, altında Kick'in küçültme tutamacına yer bırak. */
    [data-kch-popunit] #channel-chatroom [data-island]:not([data-off],[data-away]):has(> [data-activities] :is([data-activity="poll"],[data-activity="prediction"])):not(:has(> [data-detail])){
      flex:none!important;height:auto!important;min-height:0!important;gap:4px!important}
    [data-kch-popunit] #channel-chatroom [data-island] > [data-activities]:has([data-activity="poll"],[data-activity="prediction"]){
      flex:none!important;height:auto!important;min-height:0!important;contain:none!important;
      max-height:clamp(72px,calc(var(--kch-ph,440px) * .43),240px)!important;overflow-y:auto!important;overscroll-behavior:contain}
    [data-kch-popunit] #channel-chatroom [data-island][data-kch-reading-activity]{
      position:absolute!important;visibility:hidden!important;pointer-events:none!important}
    [data-kch-popunit] #channel-chatroom [data-island]:has(> [data-minimised-row] button) > button[data-handle][data-minimised][aria-expanded="false"]{display:none!important}
    /* Kick'in düğmesini ve erişilebilir adını koru, yalnızca sayaç etiketini değiştir. */
    @supports (mask-image:linear-gradient(black,black)){
      [data-kch-popunit] #channel-chatroom [data-minimised-row] > button[data-kch-activity]{
        width:30px;height:30px;min-width:30px;padding:0;display:inline-grid;place-items:center;border-radius:50%;background:rgba(22,24,28,.82)!important;color:#fff!important;text-shadow:none}
      [data-kch-popunit] #channel-chatroom button[data-kch-activity] > [data-slot="button-label"]{
        display:block;width:17px;height:17px;font-size:0!important;overflow:hidden;background:currentColor}
      [data-kch-popunit] #channel-chatroom button[data-kch-activity="prediction"] > [data-slot="button-label"]{
        mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M16.58 12.97C15.98 14.79 11.85 15 10 15c-1.6 0-3.1-.16-4.22-.44q-2.02-.51-2.36-1.6c-1.1.57-1.75 1.27-1.75 2.04 0 1.84 3.73 3.33 8.33 3.33s8.33-1.49 8.33-3.33c0-.77-.65-1.47-1.75-2.03M2 4.68a3 3 0 0 1 1.66 1.65c.2.45.82.45 1.02 0a3 3 0 0 1 1.65-1.65.56.56 0 0 0 0-1.02A3 3 0 0 1 4.68 2a.56.56 0 0 0-1.02 0A3 3 0 0 1 2 3.66a.56.56 0 0 0 0 1.02'/%3E%3Cpath d='M15.83 12.5 12.5 5.83l3.37-1.44a.83.83 0 0 0-.17-1.58L10 1.67 8.33 3.33 4.17 12.5c0 2.22 11.66 2.22 11.66 0m-5.6-1.98c.56-.25.87-.57 1.13-1.13.14-.3.56-.3.7 0 .25.56.56.87 1.12 1.13.31.14.31.55 0 .7-.55.25-.86.56-1.12 1.12a.38.38 0 0 1-.7 0 2 2 0 0 0-1.13-1.12.38.38 0 0 1 0-.7'/%3E%3C/svg%3E") center/contain no-repeat}
      [data-kch-popunit] #channel-chatroom button[data-kch-activity="poll"] > [data-slot="button-label"]{
        mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M12.08 2.26H7.92c-.25 0-.45.2-.45.45v14.58c0 .25.2.45.45.45h4.16c.25 0 .45-.2.45-.45V2.71c0-.25-.2-.45-.45-.45M6.13 17.74H2.11a.45.45 0 0 1-.44-.45V8.1c0-.24.2-.44.44-.44l4.01-.03c.25 0 .46.2.46.45v9.22c0 .24-.2.44-.45.44m11.76-4.76h-4.02c-.25 0-.45.2-.45.44v3.87c0 .25.2.45.45.45h4.02c.24 0 .44-.2.44-.45v-3.87c0-.24-.2-.44-.44-.44'/%3E%3C/svg%3E") center/contain no-repeat}
      [data-kch-popunit] #channel-chatroom button[data-kch-activity="pin"] > [data-slot="button-label"]{
        mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cg transform='rotate(45 12 12)' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 3h12M8 3v6l-3 4v2h14v-2l-3-4V3M12 15v7'/%3E%3C/g%3E%3C/svg%3E") center/contain no-repeat}
    }
    [data-kch-popunit] #channel-chatroom [data-island] > [data-activities]:has([data-activity="pinned_message"]){
      max-height:50vh;overflow-y:auto;padding-block:4px}
    [data-kch-popunit] #channel-chatroom [data-island] > [data-activities] div:has(> [data-activity="pinned_message"]){
      background:var(--color-surface-bg-highest,#23262b)!important;text-shadow:none}
    /* Gönder artık yazı alanıyla aynı satırda. Yalnızca ayrı alt araç satırını gizle. */
    [data-kch-popunit] #chatroom-footer div:has(> div > :is([data-testid="channel-points-button"],#send-message-button)):not(:has(#chat-input-wrapper,[contenteditable],textarea)){display:none!important}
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
    [data-kch-pop="off"] > .kch-popresize{display:none!important}
    [data-kch-noanim] > *,[data-kch-dragging] > *{transition:none!important}
    .kch-root .kch-fsrange{flex:1;min-width:80px;margin:0;accent-color:var(--kch-accent,#53fc18);cursor:pointer}
    .kch-root .kch-fsrow.kch-locked{cursor:default}
    .kch-root .kch-fsrow.kch-locked:hover{border-color:var(--kch-line,#3a3a3d)}
    .kch-root .kch-fsrow.kch-locked .kch-valbtn{color:var(--kch-muted,#8a8a90);cursor:default}
    .kch-root .kch-fsrow > .kch-fsval{width:40px}
    .kch-root .kch-lockbtn{flex:none;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border-radius:6px;border:1px solid var(--kch-line,#3a3a3d);background:var(--kch-bg,#18181b);color:var(--kch-muted,#8a8a90);cursor:pointer}
    .kch-root .kch-lockbtn:hover{color:var(--kch-text,#efeff1);border-color:var(--kch-accent,#53fc18)}
    .kch-root .kch-lockbtn.kch-on{color:var(--kch-accent,#53fc18);border-color:var(--kch-accent,#53fc18)}
    .kch-root .kch-fsrow .kch-vwrap{display:flex;align-items:center;gap:8px;flex:none}
    .kch-root .kch-fsval{width:38px;text-align:right;color:var(--kch-accent,#53fc18);font-weight:700;font-size:12px;flex:none}
    [data-kch-fs].cursor-none > .kch-fsopen{opacity:0;pointer-events:none}
    [data-kch-fs="off"] > .kch-fsopen{display:flex}
    [data-kch-fs] > [data-kch-unit]{flex:none;height:100%;position:relative;z-index:100000;width:var(--kch-fs-w,var(--chat-width,331px));transition:width .25s ease,visibility 0s}
    .kch-root .kch-head{display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--kch-surface,#232326);border-bottom:1px solid var(--kch-line,#3a3a3d);user-select:none}
    #kch-panel .kch-head{cursor:move}
    #kch-panel.kch-docked .kch-head{cursor:default}
    .kch-root .kch-logo{width:18px;height:18px;border-radius:4px;flex:none;object-fit:cover}
    .kch-root .kch-title{font-weight:700;color:var(--kch-accent,#53fc18);flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .kch-root .kch-hshield.kch-on{color:var(--kch-accent,#53fc18)}
    .kch-root .kch-hshield.kch-bad{color:var(--kch-danger,#ff5a5f)}
    .kch-root#kch-adwin .kch-title{white-space:normal;line-height:1.2}
    .kch-root .kch-ver{color:var(--kch-muted,#8a8a90);font-size:11px;flex:none;white-space:nowrap}
    .kch-root .kch-title.kch-plain{color:var(--kch-text,#efeff1)}
    .kch-root .kch-count{color:var(--kch-secondary,#adadb8);font-size:12px}
    .kch-root button{background:none;border:0;color:var(--kch-secondary,#adadb8);cursor:pointer;font-size:14px;padding:2px 6px;border-radius:4px;display:inline-flex;align-items:center;justify-content:center}
    .kch-root button:hover{background:var(--kch-line,#3a3a3d);color:var(--kch-text,#fff)}
    .kch-root button svg{display:block}
    .kch-root .kch-del:hover{color:var(--kch-danger,#ff6b6b)}
    .kch-root .kch-confirm{display:none;align-items:center;gap:6px;padding:6px 10px;background:var(--kch-alert,#2a1d1d);border-bottom:1px solid var(--kch-alertline,#4a2a2a);font-size:12px}
    .kch-root .kch-confirm span{flex:1}
    .kch-root .kch-confirm button{font-size:12px;padding:3px 9px;border:1px solid var(--kch-hover,#4a4a50)}
    .kch-root .kch-confirm .kch-yes{color:var(--kch-danger,#ff6b6b);border-color:var(--kch-danger,#ff6b6b)}
    .kch-root .kch-search{margin:8px 10px 4px;padding:5px 8px;background:var(--kch-field,#0e0e10);border:1px solid var(--kch-line,#3a3a3d);border-radius:4px;color:var(--kch-text,#efeff1);outline:none}
    .kch-root .kch-search:focus{border-color:var(--kch-accent,#53fc18)}
    .kch-root .kch-list,.kch-root .kch-clist{overflow-y:auto;padding:4px 10px 10px;flex:1;min-height:0;position:relative}
    .kch-root .kch-msg{position:relative;padding:4px 44px 4px 0;border-bottom:1px solid transparent;word-break:break-word}
    .kch-root .kch-star,.kch-root .kch-copy{position:absolute;top:3px;padding:2px;color:var(--kch-muted,#8b8b95);opacity:0}
    .kch-root .kch-star{right:0}
    .kch-root .kch-copy{right:22px}
    .kch-root .kch-msg:hover .kch-star,.kch-root .kch-star.kch-on,
    .kch-root .kch-msg:hover .kch-copy,.kch-root .kch-fav:hover .kch-copy,.kch-root .kch-copy.kch-done{opacity:1}
    @media (hover:none){.kch-root .kch-star,.kch-root .kch-copy{opacity:.6}}
    .kch-root .kch-star:hover{color:var(--kch-warning,#f5c518)}
    .kch-root .kch-copy:hover{color:var(--kch-text,#efeff1)}
    .kch-root .kch-fav .kch-copy{top:5px}
    .kch-root .kch-link{color:var(--kch-link,#53a8ff);text-decoration:underline;word-break:break-all}
    .kch-root .kch-link:hover{color:var(--kch-link,#8cc4ff)}
    #kch-favs{width:min(540px,calc(100vw - 16px));max-height:360px}
    .kch-root .kch-fbody{display:flex;flex:1;min-height:0}
    .kch-root .kch-fchans{width:150px;flex:none;overflow-y:auto;border-right:1px solid var(--kch-raised,#2e2e32);padding:6px 6px 8px}
    .kch-root .kch-fbody.kch-nochan .kch-fchans{display:none}
    .kch-root .kch-fchan{display:flex;flex-direction:column;align-items:flex-start;gap:1px;width:100%;padding:6px 8px;margin-bottom:3px;border:0;border-radius:6px;background:transparent;color:var(--kch-text,#efeff1);font-size:13px;text-align:left;cursor:pointer}
    .kch-root .kch-fchan:hover{background:var(--kch-raised,#2a2a2e)}
    .kch-root .kch-fchan.kch-cur{background:var(--kch-surface,#232326);box-shadow:inset 2px 0 0 var(--kch-accent,#53fc18)}
    .kch-root .kch-fchan b{font-weight:600;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .kch-root .kch-fchan small{font-size:11px;color:var(--kch-secondary,#adadb8)}
    .kch-root .kch-fbody .kch-list{flex:1;min-width:0}
    #kch-langs{width:220px}
    #kch-fsset{width:340px}
    #kch-fsset .kch-column-choice{display:flex;align-items:center;gap:9px;min-height:34px;flex:none}
    #kch-fsset .kch-column-choice[aria-pressed="true"]{border-color:var(--kch-accent,#53fc18)}
    #kch-fsset .kch-column-choice .kch-mark{margin-left:auto;color:var(--kch-accent,#53fc18)}
    #kch-fsset .kch-swatch{display:inline-block;vertical-align:middle;width:15px;height:15px;border:1px solid #85858b;border-radius:50%;flex:none}
    #kch-fsset .kch-column-open .kch-valbtn{display:flex;align-items:center;gap:6px}
    #kch-fsset .kch-column-open .kch-valbtn::after{content:"›"}
    #kch-fsset .kch-color-edit{display:flex;align-items:center;gap:8px;padding:4px 0}
    #kch-fsset .kch-color-edit input{height:32px;min-width:0;border-radius:5px;border:1px solid var(--kch-line,#47474d);background:var(--kch-field,#101013);color:var(--kch-text,#efeff1)}
    #kch-fsset .kch-color-chip{width:46px;height:32px;border:1px solid #85858b;box-shadow:inset 0 0 0 2px var(--kch-bg,#18181b)}
    #kch-fsset .kch-color-chip[aria-expanded=true]{outline:2px solid var(--kch-accent,#53fc18);outline-offset:1px}
    #kch-fsset .kch-menu:has(.kch-color-chip[aria-expanded=true]) .kch-column-choice{display:none}
    #kch-fsset .kch-color-plane{position:relative;height:148px;border-radius:6px;cursor:crosshair;touch-action:none;user-select:none;
      background:linear-gradient(transparent,#000),linear-gradient(to right,#fff,transparent),hsl(var(--hue) 100% 50%)}
    #kch-fsset .kch-color-plane i{position:absolute;width:14px;height:14px;box-sizing:border-box;transform:translate(-50%,-50%);pointer-events:none;
      border:2px solid white;border-radius:50%;box-shadow:0 0 0 1px #0009,0 1px 4px #0009}
    #kch-fsset .kch-palette{flex:none;padding:6px 6px 0}
    #kch-fsset .kch-hue{appearance:none;display:block;width:100%;height:14px;margin:14px 0 6px;border-radius:10px;cursor:pointer;
      background:linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)}
    #kch-fsset .kch-hue::-moz-range-thumb{width:12px;height:16px;background:transparent;border:2px solid white;border-radius:5px;box-shadow:0 0 2px black}
    #kch-fsset .kch-hue::-webkit-slider-thumb{appearance:none;width:14px;height:20px;background:transparent;border:2px solid white;border-radius:5px;box-shadow:0 0 2px black}
    #kch-fsset .kch-color-edit input[type=text]{width:100px;padding:0 8px;font:13px monospace}
    #kch-fsset .kch-color-edit input[aria-invalid=true]{border-color:var(--kch-danger,#ff6b6b)}
    #kch-backup{width:300px}
    @keyframes kch-dim-in{from{opacity:0}to{opacity:1}}
    #kch-news{width:460px;height:min(620px,calc(100vh - 32px))}
    .kch-root .kch-newsbody{flex:1;min-height:0;overflow-y:auto;padding:6px 18px 14px;scrollbar-width:thin;scrollbar-color:var(--kch-scroll,rgba(255,255,255,.25)) transparent}
    .kch-root .kch-newsbody h4{margin:16px 0 8px;font-size:15px;font-weight:700;color:var(--kch-text,#fff);display:flex;align-items:center;gap:8px}
    .kch-root .kch-newsbody h4 i{font-style:normal;font-size:10px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;color:var(--kch-onaccent,#0b0e0f);background:var(--kch-accent,#53fc18);border-radius:4px;padding:1px 6px}
    .kch-root .kch-news-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;font-size:12.5px;line-height:1.5;color:var(--kch-text,#dcdce0)}
    .kch-root .kch-news-list li{position:relative;padding-left:16px}
    .kch-root .kch-news-list li::before{content:"";position:absolute;left:3px;top:.62em;width:5px;height:5px;border-radius:50%;background:var(--kch-accent,#53fc18)}
    .kch-root .kch-news-list b{color:var(--kch-text,#fff)}
    .kch-root .kch-logo.kch-logolink{cursor:pointer}
    .kch-root .kch-bakbody{display:flex;flex-direction:column;gap:8px;padding:10px;overflow-y:auto;min-height:0}
    .kch-root .kch-bak-why{margin:0 0 4px;font-size:12.5px;line-height:1.5;color:var(--kch-secondary,#adadb8)}
    .kch-root .kch-bak-sub{margin:-3px 2px 6px;font-size:11.5px;line-height:1.45;color:var(--kch-muted,#8a8a90)}
    @keyframes kch-fade{from{opacity:0}to{opacity:1}}
    #kch-intro{left:0;top:0;width:100vw;height:100vh;max-width:none;background:transparent;border:0;border-radius:0;box-shadow:none;overflow:visible;pointer-events:none}
    #kch-intro .kch-tblock{position:fixed;inset:0;pointer-events:auto;background:transparent}
    #kch-intro .kch-tspot{position:fixed;border-radius:9px;box-shadow:0 0 0 9999px rgba(0,0,0,.62);outline:2px solid var(--kch-accent,#53fc18);
      transition:left .25s,top .25s,width .25s,height .25s;pointer-events:none}
    #kch-intro .kch-tspot.kch-none{outline:none}
    #kch-intro .kch-tip{position:fixed;width:min(340px,calc(100vw - 24px));box-sizing:border-box;padding:14px 16px;background:var(--kch-bg,#18181b);color:var(--kch-text,#efeff1);
      border:1px solid var(--kch-accent,#53fc18);border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.7);pointer-events:auto;animation:kch-fade .2s ease-out}
    #kch-intro .kch-tip p{max-height:45vh;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
    #kch-intro .kch-example{display:flex;gap:7px;align-items:center;padding:8px 10px;margin:0 0 8px;background:var(--kch-raised,#29292d);border-radius:6px;color:var(--kch-text,#dedee4);font-size:13px}
    #kch-intro .kch-example strong{color:var(--kch-purple,#bda6ff)}
    #kch-intro .kch-example svg{flex:none}
    @media(max-height:480px){#kch-intro .kch-tip{max-height:calc(100vh - 16px);overflow-y:auto}#kch-intro .kch-arrow{display:none!important}}
    #kch-intro .kch-tip h4{display:flex;align-items:center;gap:8px;margin:0 0 7px;font-size:16px;font-weight:700;color:var(--kch-accent,#53fc18)}
    #kch-intro .kch-tlogo{width:24px;height:24px;border-radius:5px;flex:none}
    #kch-intro .kch-tip.kch-first .kch-tlogo{width:40px;height:40px;border-radius:8px}
    #kch-intro .kch-tip.kch-first h4{font-size:18px}
    #kch-intro .kch-tip p{margin:0;font-size:14px;line-height:1.55;white-space:pre-line}
    #kch-intro .kch-tip b{font-weight:800;color:var(--kch-text,#fff);border-bottom:2px solid var(--kch-accent,#53fc18)}
    #kch-intro .kch-arrow{position:absolute;width:14px;height:14px;background:var(--kch-bg,#18181b);border:1px solid var(--kch-accent,#53fc18);transform:rotate(45deg)}
    #kch-intro .kch-q{display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;box-sizing:border-box;margin-left:6px;border:1.5px solid var(--kch-accent,#53fc18);border-radius:50%;
      font-size:11px;font-weight:700;color:var(--kch-accent,#53fc18);cursor:help;position:relative;vertical-align:middle;white-space:normal}
    #kch-intro .kch-q .kch-qtip{display:none;position:absolute;right:-8px;bottom:calc(100% + 9px);width:250px;padding:9px 11px;background:var(--kch-surface,#232326);border:1px solid var(--kch-accent,#53fc18);
      border-radius:8px;box-shadow:0 6px 20px var(--kch-shadow,rgba(0,0,0,.6));font-size:12px;font-weight:400;line-height:1.45;color:var(--kch-text,#efeff1);text-align:left;z-index:2}
    #kch-intro .kch-q:hover .kch-qtip,#kch-intro .kch-q:focus .kch-qtip{display:block}
    #kch-intro .kch-tlangs{display:none;flex-wrap:wrap;gap:6px;margin-top:12px}
    #kch-intro .kch-tip.kch-first .kch-tlangs{display:flex}
    #kch-intro .kch-tlang{display:inline-flex;align-items:center;padding:4px 9px;border:1px solid var(--kch-line,#3a3a3d);border-radius:6px;background:transparent;color:var(--kch-text,#efeff1);font-size:12px;cursor:pointer}
    #kch-intro .kch-tlang:hover{border-color:var(--kch-accent,#53fc18)}
    #kch-intro .kch-tlang.kch-cur{background:var(--kch-accent,#53fc18);border-color:var(--kch-accent,#53fc18);color:var(--kch-onaccent,#0b0e0f);font-weight:700}
    #kch-intro .kch-tfoot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px}
    #kch-intro .kch-tcount{flex:1;text-align:center;font-size:12px;color:var(--kch-secondary,#adadb8)}
    #kch-intro .kch-next{padding:6px 14px;border:0;border-radius:6px;background:var(--kch-accent,#53fc18);color:var(--kch-onaccent,#0b0e0f);font-weight:700;cursor:pointer}
    #kch-intro .kch-back{padding:6px 10px;border:1px solid var(--kch-line,#3a3a3d);border-radius:6px;background:transparent;color:var(--kch-text,#efeff1);cursor:pointer}
    #kch-intro .kch-back:hover{border-color:var(--kch-accent,#53fc18)}
    #kch-intro .kch-tbtns{display:flex;gap:6px}
    #kch-intro .kch-skip{padding:6px 4px;border:0;background:transparent;color:var(--kch-secondary,#adadb8);cursor:pointer}
    .kch-root .kch-fsrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 10px;min-height:40px;box-sizing:border-box;background:var(--kch-surface,#232326);border:1px solid var(--kch-line,#3a3a3d);border-radius:6px;font-size:13px}
    .kch-root .kch-fsrow.kch-click{cursor:pointer;user-select:none}
    .kch-root .kch-fsrow.kch-click:hover{border-color:var(--kch-accent,#53fc18)}
    .kch-root .kch-valbtn{padding:3px 10px;border-radius:5px;background:var(--kch-bg,#18181b);border:1px solid var(--kch-line,#3a3a3d);color:var(--kch-accent,#53fc18);font-weight:700;font-size:12px;cursor:pointer;flex:none}
    .kch-root .kch-valbtn:hover{border-color:var(--kch-accent,#53fc18)}
    .kch-root .kch-menu-btn.kch-soon{opacity:.5;cursor:default}
    .kch-root .kch-menu-btn.kch-soon:hover{background:var(--kch-surface,#232326)}
    .kch-root .kch-tabbar{padding:10px 10px 0}
    .kch-root .kch-menu.kch-tabpane{display:none}
    .kch-root .kch-menu.kch-tabpane.kch-open{display:flex}
    @keyframes kch-tab-r{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:none}}
    @keyframes kch-tab-l{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
    .kch-root[data-tabdir="r"] .kch-menu.kch-tabpane.kch-open{animation:kch-tab-r .2s ease-out}
    .kch-root[data-tabdir="l"] .kch-menu.kch-tabpane.kch-open{animation:kch-tab-l .2s ease-out}
    .kch-root .kch-segbtn{text-align:center;min-width:0;white-space:normal;overflow-wrap:anywhere}
    .kch-root .kch-tabseg{position:relative}
    .kch-root .kch-segind{position:absolute;top:2px;bottom:2px;left:2px;width:calc((100% - 8px) / 3);border-radius:6px;background:var(--kch-accent,#53fc18);transition:transform .22s ease}
    .kch-root .kch-tabseg[data-sel="fs"] .kch-segind{transform:translateX(calc(100% + 2px))}
    .kch-root .kch-cb{width:18px;height:18px;flex:none;box-sizing:border-box;border-radius:5px;border:2px solid var(--kch-muted,#6b6b73);background:transparent;padding:0;cursor:pointer;position:relative;transition:background .15s ease,border-color .15s ease}
    .kch-root .kch-cb:hover{border-color:var(--kch-secondary,#adadb8)}
    .kch-root .kch-cb[aria-checked="true"]{background:var(--kch-accent,#53fc18);border-color:var(--kch-accent,#53fc18)}
    .kch-root .kch-cb[aria-checked="true"]::after{content:"";position:absolute;left:50%;top:46%;width:4px;height:8px;margin:-4px 0 0 -2px;box-sizing:content-box;border:solid var(--kch-onaccent,#0b0e0f);border-width:0 2px 2px 0;transform:rotate(45deg)}
    .kch-root .kch-cb:disabled{opacity:.4;cursor:not-allowed}
    .kch-root .kch-q{display:inline-flex;align-items:center;justify-content:center;flex:none;width:16px;height:16px;box-sizing:border-box;border:1.5px solid var(--kch-accent,#53fc18);border-radius:50%;font-size:10px;font-weight:700;color:var(--kch-accent,#53fc18);cursor:help;position:relative}
    .kch-root .kch-q .kch-qtip{display:none;position:absolute;left:-90px;top:calc(100% + 8px);width:250px;padding:9px 11px;background:var(--kch-surface,#232326);border:1px solid var(--kch-accent,#53fc18);border-radius:8px;box-shadow:0 6px 20px var(--kch-shadow,rgba(0,0,0,.6));font-size:12px;font-weight:400;line-height:1.45;color:var(--kch-text,#efeff1);text-align:left;z-index:5;white-space:normal}
    .kch-root .kch-q:hover .kch-qtip,.kch-root .kch-q:focus .kch-qtip{display:block}
    .kch-root .kch-transsel,.kch-root .kch-transin{width:100%;box-sizing:border-box;margin:2px 0;padding:7px 8px;border-radius:8px;border:1px solid var(--kch-line,#3a3a3d);background:var(--kch-bg,#18181b);color:var(--kch-text,#efeff1);font:inherit;font-size:13px}
    .kch-root .kch-transin::placeholder{color:var(--kch-muted,#7d7d85)}
    .kch-root .kch-tselbtn{display:flex;align-items:center;gap:8px;text-align:left;cursor:pointer}
    .kch-root .kch-tselbtn:hover{border-color:var(--kch-accent,#53fc18)}
    .kch-root .kch-tselbtn .kch-tchev{margin-left:auto;color:var(--kch-secondary,#adadb8);font-size:11px}
    .kch-root .kch-tlistbox{max-height:170px;overflow-y:auto;margin-top:4px;border:1px solid var(--kch-line,#3a3a3d);border-radius:8px;background:var(--kch-bg,#18181b);scrollbar-width:thin;scrollbar-color:var(--kch-scroll,rgba(255,255,255,.25)) transparent}
    .kch-root .kch-tli{display:flex;align-items:center;gap:8px;padding:6px 9px;cursor:pointer;color:var(--kch-text,#efeff1);font-size:13px}
    .kch-root .kch-tli:hover{background:var(--kch-raised,#2a2a2e)}
    .kch-root .kch-tli.kch-cur{background:var(--kch-surface,#232326);box-shadow:inset 2px 0 0 var(--kch-accent,#53fc18)}
    .kch-root .kch-tselwrap,.kch-root .kch-engwrap{width:68%}
    .kch-root .kch-engs{display:flex;gap:6px;margin:3px 0}
    .kch-root .kch-engcard{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;padding:9px 6px 8px;border:1px solid var(--kch-line,#3a3a3d);border-radius:9px;background:var(--kch-bg,#18181b);color:var(--kch-secondary,#adadb8);font-size:12px;cursor:pointer}
    .kch-root .kch-engcard:hover{border-color:var(--kch-accent,#53fc18)}
    .kch-root .kch-engcard.kch-on{border-color:var(--kch-accent,#53fc18);background:rgba(83,252,24,.1);color:var(--kch-text,#efeff1);font-weight:700}
    .kch-root .kch-engbadge{display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;background:var(--kch-raised,#2a2a2e);color:var(--kch-secondary,#adadb8);font-size:15px;font-weight:700}
    .kch-root .kch-engcard.kch-on .kch-engbadge{background:var(--kch-accent,#53fc18);color:var(--kch-onaccent,#0b0e0f)}
    #kch-settings{width:260px;max-height:calc(100vh - 16px)}
    #kch-settings .kch-setbody{overflow-y:auto;min-height:0}
    .kch-root .kch-setbody{padding:8px 10px 10px;display:flex;flex-direction:column;gap:6px}
    .kch-root .kch-flrow{display:inline-flex;align-items:center;gap:8px}
    .kch-root .kch-transsel option{background:var(--kch-bg,#18181b);color:var(--kch-text,#efeff1)}
    .kch-root .kch-tabseg[data-sel="trans"] .kch-segind{transform:translateX(calc(200% + 4px))}
    [data-kch-tr]{display:block;margin-top:2px;font-size:12px;line-height:1.35;color:var(--kch-muted,#9aa0a6);font-style:italic;word-break:break-word}
    #kch-ctrl [data-pane="trans"]{gap:9px;color-scheme:var(--kch-scheme,dark)}
    #kch-ctrl [data-pane="trans"]>*{flex:none}
    #kch-ctrl .tx-main{padding:5px 1px 10px;justify-content:space-between;border-bottom:1px solid var(--kch-line,#343439)}
    .tx-grid,.tx-langs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
    #kch-ctrl .tx-grid>div{width:auto;min-width:0}
    .tx-label,.tx-reply,.tx-langs label{display:flex;align-items:center;gap:7px}
    .tx-label{margin-bottom:5px;color:var(--kch-secondary,#bcbcc5);font-size:12px}
    .tx-grid .kch-q{width:14px;height:14px;color:var(--kch-secondary,#bcbcc5);border-color:var(--kch-muted,#777781)}
    #kch-ctrl .tx-grid select,#kch-draft :is(select,textarea){box-sizing:border-box;min-width:0;width:100%;padding:7px;background:var(--kch-field,#101013);color:var(--kch-text,#f3f3f4);border:1px solid var(--kch-line,#3b3b42);border-radius:6px;outline:none;font:inherit;color-scheme:var(--kch-scheme,dark)}
    #kch-ctrl .tx-grid select:focus,#kch-draft :is(select,textarea):focus{border-color:var(--kch-accent,#53fc18)}
    .tx-fold{border-radius:6px;background:var(--kch-surface,#242428);padding:0 9px}
    .tx-fold summary{cursor:pointer;padding:8px 0;list-style:none;display:flex;align-items:center;gap:6px}
    .tx-fold summary:after{content:'⌄';color:var(--kch-secondary,#bcbcc5);margin-left:auto}
    .tx-fold[open] summary:after{transform:rotate(180deg)}
    .tx-fold[open]{padding-bottom:9px}
    .tx-fold b{color:var(--kch-accent,#53fc18);font-size:11px}
    .tx-small{font-size:11px;line-height:1.45;color:var(--kch-muted,#a9abb5)}
    .tx-langs{gap:6px;max-height:148px;overflow:auto;margin-top:7px;scrollbar-width:thin}
    .tx-langs label{font-size:12px;cursor:pointer}
    .tx-reply input,.tx-langs input{accent-color:var(--kch-accent,#53fc18);width:14px;height:14px;cursor:pointer}
    .kch-engstat:empty,[data-kch-tr]:empty{display:none}
    .tx-render{font-size:12px;line-height:1.45;margin-top:5px;color:var(--kch-secondary,#c9d8cc);overflow-wrap:anywhere}
    .tx-quote{border-inline-start:2px solid #7f8e83;padding-inline-start:5px;color:var(--kch-muted,#a3a5b0);font-size:11px}
    .kch-root .ka-has:has(>.tx-icon){padding-right:87px}
    .kch-root .ka-has>button.tx-icon{position:absolute;top:3px;right:66px;padding:2px;opacity:0}
    .kch-root .ka-has:is(:hover,:focus-within)>button.tx-icon{opacity:1}
    @media(hover:none){.kch-root .ka-has>button.tx-icon{opacity:.8}}
    .kch-root .tx-icon:hover,.kch-live-tools .tx-icon:hover{color:var(--kch-accent,#53fc18)}
    #chatroom-footer div:has(> #kch-draft-trigger) > div:has(#chat-input-wrapper){min-width:0}
    #kch-draft-trigger{flex:none;background:transparent;color:inherit;border:0;width:28px;height:28px;padding:4px;display:inline-grid;place-items:center;cursor:pointer;border-radius:5px}
    #kch-draft-trigger:hover{color:var(--kch-accent,#53fc18);background:#ffffff12}
    #kch-draft{top:50%;left:50%;transform:translate(-50%,-50%);width:390px;max-height:90vh}
    .tx-body{display:grid;gap:10px;padding:12px;overflow:auto}
    #kch-draft textarea{resize:vertical;min-height:64px}
    .tx-actions{display:flex;align-items:center;gap:8px}
    #kch-draft .tx-actions button{padding:8px;font-size:13px;flex:1;background:var(--kch-raised,#303036);min-width:30%}
    #kch-draft .tx-actions select{flex:1}
    #kch-draft .tx-actions .tx-primary{background:var(--kch-accent,#53fc18);color:var(--kch-onaccent,#131414);font-weight:600}
    #kch-draft button:disabled{opacity:.5;cursor:default}
    .tx-status{font-size:12px;color:var(--kch-secondary,#bbbcc3)}
    .tx-status:empty{display:none}
    .kch-root .kch-tabseg .kch-segbtn{position:relative;z-index:1;transition:color .22s ease;justify-content:center;line-height:1.2}
    .kch-root .kch-tabseg .kch-segbtn.kch-on{background:transparent}
    .kch-root .kch-seglabel{font-size:12px;color:var(--kch-secondary,#adadb8);padding:0 2px}
    .kch-root .kch-seg{display:flex;gap:2px;padding:2px;background:var(--kch-bg,#18181b);border:1px solid var(--kch-line,#3a3a3d);border-radius:8px}
    .kch-root .kch-segbtn{flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 8px;border:0;border-radius:6px;background:transparent;color:var(--kch-secondary,#adadb8);font-size:12px;cursor:pointer}
    .kch-root .kch-segbtn.kch-on{background:var(--kch-accent,#53fc18);color:var(--kch-onaccent,#0b0e0f);font-weight:700}
    .kch-root .kch-segbtn[disabled]{opacity:.45;cursor:default}
    .kch-root .kch-segbtn i{font-style:normal;font-size:10px;font-weight:400}
    .kch-root .kch-tag{font-size:11px;color:var(--kch-secondary,#adadb8)}
    .kch-root .kch-fav{padding:6px 0;border-bottom:1px solid var(--kch-raised,#2a2a2e);position:relative;padding-right:44px;word-break:break-word}
    .kch-root .kch-fav .kch-fwho{font-weight:700;margin-right:6px}
    .kch-root .kch-fav .kch-star{opacity:1;top:5px}
    .kch-root .kch-time{color:var(--kch-muted,#767680);font-size:11px;margin-right:6px}
    .kch-root .kch-isreply{border-left:2px solid var(--kch-accent,#53fc18);padding-left:7px}
    .kch-root .kch-reply{display:flex;align-items:center;gap:4px;color:var(--kch-muted,#8b8b95);font-size:11px;margin-bottom:2px;min-width:0}
    .kch-root .kch-reply svg{flex:none}
    .kch-root .kch-reply span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
    .kch-root .kch-emote{height:22px;width:auto;vertical-align:middle;margin:0 1px}
    .kch-root .kch-reply .kch-emote{height:14px}
    .kch-root .kch-empty{color:var(--kch-muted,#767680);padding:14px 0;text-align:center}
    .kch-root mark{background:#53fc1840;color:inherit;border-radius:2px}
    .kch-root .kch-clickable{cursor:pointer}
    .kch-root .kch-clickable:hover{background:var(--kch-hover,#ffffff0a)}
    .kch-root .kch-msg.kch-sel,.kch-root .kch-fav.kch-sel{background:#53fc1818}
    .kch-root .kch-day{display:flex;align-items:center;gap:8px;margin:8px 0 4px;color:var(--kch-muted,#8b8b95);font-size:11px;font-weight:600}
    .kch-root .kch-day i{flex:1;height:0;border-top:1px solid var(--kch-line,#3a3a3d)}
    #kch-chain .kch-citem{padding:4px 6px;border-radius:4px;word-break:break-word}
    #kch-chain .kch-citem.kch-sel{background:#53fc1822}
    #kch-chain .kch-cnick{font-weight:700}
    #kch-chain .kch-missing .kch-ctext{opacity:.6;font-style:italic}
    #kch-ctrl{width:350px}
    .kch-root .kch-new{display:inline-block;flex:none;font-size:10px;font-weight:750;line-height:16px;padding:0 6px;
      border-radius:5px;color:var(--kch-accent,#53fc18);background:color-mix(in srgb,currentColor 12%,transparent)}
    .kch-root .kch-menu-btn .kch-new{margin-right:auto}

    #kch-feature{flex-direction:row;align-items:center;gap:9px;padding:6px 9px;overflow:visible;
      width:max-content;max-width:min(430px,100vw - 20px);border-radius:10px;font-size:13px;line-height:1.35}
    #kch-feature::after{content:"";position:absolute;top:var(--tip-y);right:-6px;width:11px;height:11px;
      transform:translateY(-50%) rotate(45deg);background:var(--kch-bg,#18181b);border:inherit;border-left:0;border-bottom:0}
    #kch-feature[data-side="right"]::after{right:auto;left:-6px;transform:translateY(-50%) rotate(225deg)}
    #kch-feature{cursor:pointer;flex-wrap:wrap;gap:6px 10px}
    #kch-feature .kch-tip-count{font-size:12px;font-variant-numeric:tabular-nums;color:var(--kch-secondary,#d4d4db)}
    #kch-feature .kch-tip-actions{display:flex;gap:6px;align-items:center;margin-left:auto;flex-wrap:wrap}
    #kch-feature .kch-tip-skip.kch-tip-all{color:inherit;background:transparent}
    #kch-feature .kch-tip-open span:last-child{min-width:0;overflow-wrap:anywhere}
    #kch-feature .kch-tip-open{display:flex;gap:9px;align-items:center;color:inherit;background:transparent;font:inherit;text-align:left;white-space:normal;cursor:pointer;min-width:0}
    #kch-feature .kch-tip-open:focus-visible{outline:2px solid var(--kch-accent,#53fc18)}
    #kch-feature .kch-tip-skip{flex:none;padding:4px 8px;font:inherit;font-weight:600;cursor:pointer;border-radius:6px;
      color:var(--kch-accent,#53fc18);background:color-mix(in srgb,currentColor 11%,transparent)}
    #kch-feature .kch-tip-skip:hover{box-shadow:inset 0 0 0 1px currentColor}
    .kch-root .kch-menu{display:flex;flex-direction:column;gap:6px;padding:10px;overflow-y:auto;min-height:0}
    .kch-root .kch-menu-btn{justify-content:space-between;gap:8px;width:100%;padding:8px 10px;font-size:13px;color:var(--kch-text,#efeff1);background:var(--kch-surface,#232326);border:1px solid var(--kch-line,#3a3a3d);border-radius:6px}
    .kch-root .kch-menu-btn:hover{background:var(--kch-hover,#2d2d31)}
    .kch-root .kch-trow{display:flex;align-items:center;justify-content:flex-start;gap:10px;padding:2px 2px 2px 4px;font-size:13px;color:var(--kch-text,#efeff1)}
    .kch-root :is(.kch-trow,.kch-fsrow,.kch-menu-btn)>span:first-child{min-width:0;white-space:normal;overflow-wrap:anywhere}
    .kch-root .kch-menu-btn>.kch-valbtn{max-width:58%;white-space:normal;overflow-wrap:anywhere}
    /* İki durumun da metnini ölç. Anahtarın genişliği tıklayınca değişmesin. */
    .kch-root .kch-switch,.kch-root .kch-switch:hover{position:relative;display:inline-grid;box-sizing:border-box;width:max-content;min-width:76px;height:22px;padding:0 24px 0 9px;border-radius:11px;border:0;
      background:var(--kch-accent,#53fc18);color:var(--kch-onaccent,#0b0e0f);font-weight:800;font-size:10px;letter-spacing:.3px;justify-content:flex-start;flex:none;transition:background .15s}
    .kch-root .kch-switch b,.kch-root .kch-switch::before{grid-area:1/1;white-space:nowrap;font:inherit;letter-spacing:inherit}
    .kch-root .kch-switch::before{content:attr(data-alternate);visibility:hidden;pointer-events:none}
    .kch-root .kch-switch .kch-knob{position:absolute;top:3px;left:calc(100% - 19px);width:16px;height:16px;border-radius:50%;background:#fff;
      box-shadow:0 1px 3px rgba(0,0,0,.4);transition:left .15s}
    .kch-root .kch-switch.kch-off,.kch-root .kch-switch.kch-off:hover{background:var(--kch-line,#3a3a3d);color:var(--kch-secondary,#adadb8);justify-content:flex-end;padding:0 9px 0 24px}
    .kch-root .kch-switch.kch-off .kch-knob{left:3px;background:var(--kch-muted,#8b8b95)}
    .kch-root .kch-usearch{display:none;flex-direction:column;gap:6px}
    .kch-root .kch-usearch.kch-open{display:flex}
    .kch-root .kch-uinput{margin:0}
    .kch-root .kch-ures{max-height:200px;overflow-y:auto;display:flex;flex-direction:column}
    .kch-root .kch-uitem{justify-content:space-between;gap:8px;width:100%;padding:5px 8px;font-size:13px;color:var(--kch-text,#efeff1)}
    .kch-root .kch-uitem .kch-ucount{color:var(--kch-muted,#767680);font-size:11px;flex:none}
    .kch-root .kch-uitem.kch-sel,.kch-root .kch-uitem:focus-visible{outline:2px solid var(--kch-accent,#53fc18);outline-offset:-2px}
    .kch-root .kch-uitem.kch-cur,.kch-root .kch-uitem.kch-cur .kch-ucount{color:var(--kch-accent,#53fc18)}
    .kch-root .kch-uitem.kch-cur .kch-ucount{font-size:13px}
    .kch-root .kch-uhint{color:var(--kch-muted,#767680);font-size:12px;padding:6px 2px}
    .kch-root .kch-mi-ico{display:inline-flex;color:var(--kch-secondary,#adadb8);flex:none}
    @keyframes kch-in-down{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
    @keyframes kch-in-up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    .kch-root.kch-anim-down{animation:kch-in-down .18s ease-out}
    .kch-root.kch-anim-up{animation:kch-in-up .18s ease-out}
    div[data-index] button[data-prevent-expand][disabled]{pointer-events:none!important}
    #kch-archive,#kch-around{top:50%;left:50%;transform:translate(-50%,-50%);width:526px;max-height:min(82vh,720px);z-index:2147483647;color-scheme:var(--kch-scheme,dark)}
    #kch-around{width:460px;box-shadow:0 0 0 100vmax #0008}
    .kch-root .ka-scroll{overflow:auto;overscroll-behavior:contain;min-height:0;padding:0 13px 12px;scrollbar-width:thin}
    .kch-root .ka-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:12px 13px 4px;max-height:42vh;overflow:auto;flex:none}
    .ka-form .ka-wide{grid-column:1/-1}
    .kch-root .ka-form input:not([type=checkbox]),.kch-root .ka-form select{display:block;box-sizing:border-box;width:100%;min-width:0;padding:7px 8px;font:inherit;color:var(--kch-text,#efeff1);background:var(--kch-field,#101013);border:1px solid var(--kch-hover,#414148);border-radius:5px}
    .ka-form input:focus,.ka-form select:focus{outline:1px solid var(--kch-accent,#53fc18)}
    #kch-archive .ka-picker{display:flex;justify-content:space-between;gap:6px;min-width:0;padding:7px 8px;border:1px solid var(--kch-hover,#414148);background:var(--kch-field,#101013);color:var(--kch-text,#efeff1);font:inherit;border-radius:5px}
    .ka-picker span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .ka-picker::after{content:"";width:6px;height:6px;flex:none;margin-right:3px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(45deg) translateY(-2px)}
    #kch-archive .ka-picker[aria-expanded=true]{border-color:var(--kch-accent,#53fc18)}
    #kch-archive .ka-options{position:fixed;inset:auto;margin:0;box-sizing:border-box;min-width:0;padding:6px;border-radius:7px;border:1px solid var(--kch-line,#47474d);color:var(--kch-text,#efeff1);background:var(--kch-bg,#19191c);box-shadow:0 6px 22px #0009;z-index:10;font:inherit}
    #kch-archive .ka-options[hidden]{display:none}
    #kch-archive .ka-options input{display:block;box-sizing:border-box;width:100%;padding:7px;border-radius:4px;background:var(--kch-field,#0e0e10);color:inherit;font:inherit;border:1px solid var(--kch-accent,#53fc18);outline:0}
    .ka-choices{margin-top:5px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
    .ka-choices [role=option]{padding:6px 8px;cursor:pointer;border-radius:4px;overflow-wrap:anywhere}
    .ka-choices [aria-selected=true]{color:var(--kch-accent,#53fc18)}
    .ka-choices .ka-cursor,.ka-choices [role=option]:hover{background:var(--kch-raised,#333338)}

    .ka-form label{font-size:12px;color:var(--kch-secondary,#c3c3cb);display:flex;gap:5px;align-items:center}
    .ka-form label:has(input[type=date]){display:block}
    .ka-form input[type=checkbox]{accent-color:var(--kch-accent,#53fc18)}
    .kch-root button.ka-submit{padding:7px;background:var(--kch-accent,#53fc18);color:var(--kch-onaccent,#0a1607);font-weight:700;font-size:13px}
    .kch-root .ka-muted,.kch-root .ka-caption{font-size:12px;color:var(--kch-secondary,#afb0b9)}
    .kch-root .ka-caption{padding:9px 13px;flex:none}
    .kch-root .ka-hit{border-top:1px solid var(--kch-raised,#303037);padding:8px 5px;overflow-wrap:anywhere}
    .kch-root .ka-line{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
    .ka-line strong{color:var(--kch-secondary,#b0b0ba);overflow-wrap:anywhere}
    .kch-root .ka-hit.ka-chain-open{box-shadow:inset 3px 0 var(--kch-accent,#53fc18);background:var(--kch-selected,#29372b)}
    .kch-root .ka-hit.ka-selected:hover{background:var(--kch-selected,#29452b)}
    .ka-line .ka-end{margin-inline-start:auto;display:flex;gap:3px}
    .kch-root .ka-selected{background:var(--kch-selected,#233824);border-inline-start:3px solid var(--kch-accent,#53fc18)}
    .kch-root .ka-kpis{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:12px 0}
    .ka-kpis>div{background:var(--kch-surface,#242429);padding:9px;border-radius:6px}
    .ka-kpis strong{display:block;color:var(--kch-text,#f4f4f6);font-size:16px}
    .ka-stats{width:100%;font-size:12px;border-collapse:collapse;font-variant-numeric:tabular-nums}
    .ka-stats :is(td,th){text-align:right;padding:8px 4px;border-bottom:1px solid var(--kch-raised,#303036);overflow-wrap:anywhere}
    .ka-stats :is(td,th):first-child{text-align:left;color:var(--kch-secondary,#c5c6cd)}
    .kch-root .kch-msg.ka-has,.kch-root .kch-fav.ka-has{padding-right:66px}
    .kch-root button.ka-context{position:absolute;right:44px;top:3px;padding:2px;opacity:0;color:var(--kch-secondary,#adadb8)}
    .kch-root .ka-has:hover .ka-context,.kch-root .ka-has:focus-within .ka-context{opacity:1}
    @media(hover:none){.kch-root button.ka-context{opacity:.8}}
    .kch-root .ka-health{display:flex;align-items:center;gap:6px;color:var(--kch-secondary,#bdbdc7);font-size:12px;flex-wrap:wrap}
    .ka-light{width:8px;height:8px;border-radius:50%;background:var(--ka-color,var(--kch-muted,#8b8b95));flex:none}
    .ka-nav{position:relative;display:inline-flex}
    .ka-nav .ka-light{position:absolute;right:-3px;bottom:-2px;box-shadow:0 0 0 1.5px #111;pointer-events:none}
    .kch-root .kch-s-debug span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  `;

  function injectStyles() {
    applyTheme(GM_getValue(THEME_KEY, 'dark'));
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

  // =====================================================================
  // [11] Tam ekran sohbet ve sütun modu
  // =====================================================================
  // Chat, tam ekran yapılan oynatıcı kutusunun dışında olduğu için tam ekranda görünmez.
  // Tam ekrana girince chat'in kendi kabuğu (olduğu gibi, yeniden oluşturulmadan) kutunun sağına taşınır,
  // video yana daralır; çıkınca chat eski yerine konur.
  // Ayarlar: mode (şimdilik sadece 'column'), width, auto (tam ekrana girince chat açık mı), side
  const FSSET_KEY = 'kch_fsset';
  const COLUMN_KEY = 'kch_column_theme';
  const COLUMN_COLORS = { kick: 'var(--color-surface-bg-lowest,#090b0f)', oled: '#000000', light: '#ffffff',
    signature: '#121216', aurora: '#151620', midnight: '#101828', sunset: '#21151e', custom: null };
  const validHex = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
  const validColumn = v => !!v && typeof v.name === 'string' && (v.name === 'dark' || own(COLUMN_COLORS, v.name)) && validHex(v.custom);
  // Kaldırılan Koyu yerine Kick'i kullan, kayıtlı özel rengi koru.
  const normalizeColumn = v => v.name === 'dark' ? { name: 'kick', custom: v.custom } : v;
  const savedColumn = GM_getValue(COLUMN_KEY, null);
  let column = validColumn(savedColumn) ? normalizeColumn(savedColumn) : { name: 'kick', custom: '#233047' };
  let choosingColumn = false;

  function paintColumn(unit, choice) {
    if (isGradient(choice.name)) unit.dataset.kchColumnArt = choice.name;
    else delete unit.dataset.kchColumnArt;
    if (choice.name === 'kick') {
      unit.removeAttribute('data-kch-tone');
      unit.style.removeProperty('--kch-column-bg');
      return;
    }
    const bg = COLUMN_COLORS[choice.name] || choice.custom;
    // Beyaz ve siyah metinden kontrastı yüksek olanı seç.
    const [r,g,b] = bg.slice(1).match(/../g).map(pair => {
      const c = parseInt(pair, 16) / 255;
      return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
    });
    unit.style.setProperty('--kch-column-bg', bg);
    unit.dataset.kchTone = .2126*r + .7152*g + .0722*b > .179 ? 'light' : 'dark';
  }

  function selectColumn(choice, remote = false) {
    if (!validColumn(choice)) return;
    choice = normalizeColumn(choice);
    if (column.name === choice.name && column.custom === choice.custom) return;
    column = { name: choice.name, custom: choice.custom };
    if (fsChat?.mode === 'column') paintColumn(fsChat.unit, column);
    if (!remote) GM_setValue(COLUMN_KEY, column);
    else if (fsSetEl && fsSet.mode === 'column') renderFsSettings();
  }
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

  // İki tam ekran modunda da aynı açma düğmesini ve kapatma davranışını kullan.
  function bindFsControls(chat) {
    const { unit, container } = chat;
    chat.onClick = (e) => {
      const b = e.target instanceof Element ? e.target.closest('button') : null;
      if (!b || !unit.contains(b)) return;
      if (chat.mode === 'popup' && !chat.autoPinClick &&
          b.matches('[data-island] > button[data-handle], [data-island] > [data-minimised-row] button')) {
        chat.finishActivityRead?.(false);
        chat.pinOpening = !b.matches('[aria-expanded="true"]');
        chat.restoreIsland = null;
      }
      if (b.querySelector('svg[data-ds-icon="CollapseRight"]')) {
        e.preventDefault();
        e.stopPropagation();
        setFsChatHidden(true);
      }
    };
    unit.addEventListener('click', chat.onClick, true);
    const openBtn = h('button', 'kch-fsopen');
    openBtn.type = 'button';
    openBtn.innerHTML = ICON.chat;
    openBtn.title = tr('fsChatShow');
    openBtn.onclick = () => setFsChatHidden(false);
    container.appendChild(openBtn);
    chat.openBtn = openBtn;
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
    paintColumn(unit, column);
    fs.appendChild(unit);
    bindFsControls(fsChat);
    fsChat.setW = () => {
      fs.style.setProperty('--kch-chat-w', Math.round(unit.getBoundingClientRect().width) + 'px');
      alignColumnSettings();
    };
    applyFsSettings();
    fsChat.ro = new ResizeObserver(fsChat.setW);
    fsChat.ro.observe(unit);
  }

  // =====================================================================
  // [12] Pop-up sohbet ve sabitli mesajlar
  // =====================================================================
  // Boyutu ve köşesi panelden seçilir; kilit açılırsa üstündeki ince şeritten tutulup taşınabilir.
  // Yazı yazma alanı fare üzerine gelmedikçe gizlenir, üstteki bağış şeridi ve alttaki düğme çubuğu gösterilmez.
  const POP_MARGIN = 16, POP_BOTTOM = 80; // alt boşluk oynatıcı kontrol çubuğuna yer bırakır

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
      w = clamp(popSet.cw * W, 240, W - 2 * POP_MARGIN);
      hh = clamp(popSet.ch * H, 180, maxH);
    } else {
      const sz = POP_SIZES[popSet.size] || POP_SIZES.medium;
      w = clamp(sz[0], 200, W - 2 * POP_MARGIN);
      hh = clamp(sz[1], 160, maxH);
    }
    const custom = popSet.pos === 'custom';
    const bottomAnchor = !custom && popSet.pos[0] === 'b';
    const rightAnchor = !custom && popSet.pos[1] === 'r';
    let x, y, yIdle;
    if (custom) {
      x = clamp(popSet.x * W, 0, W - w);
      y = yIdle = clamp(popSet.y * H, 0, H - hh);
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
    const opacity = clamp(popSet.op, 0, 100);
    const blur = clamp(popSet.blur, 0, 40);
    st.setProperty('--kch-pa', String(opacity / 100));
    st.setProperty('--kch-pb', blur + 'px');
    c.toggleAttribute('data-kch-pop-clear', opacity === 0 && blur === 0);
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
          const w = clamp(start.w + (k.handleRight ? dx : -dx), 240, k.W - 2 * POP_MARGIN);
          const hh = clamp(start.h + (k.handleBottom ? dy : -dy), 180, k.H - POP_MARGIN - POP_BOTTOM);
          popSet.size = 'custom';
          popSet.cw = w / k.W;
          popSet.ch = hh / k.H;
        } else {
          popSet.pos = 'custom';
          popSet.x = clamp(start.x + dx, 0, k.W - k.w) / k.W;
          popSet.y = clamp(start.y + dy, 0, k.H - k.h) / k.H;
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

  // Kick küçültünce kartları DOM'dan kaldırır. Son açık kartı yalnızca aynı kutu için hatırla.
  const activityKinds = new WeakMap();
  function syncActivityIcon(island, removedList) {
    if (!island) return;
    const counter = island.querySelector(':scope > [data-minimised-row] > button');
    const list = island.querySelector(':scope > [data-activities]') || (counter && removedList);
    if (list) {
      const cards = list.querySelectorAll('[data-activity]');
      // Yan taraftaki küçük etkinlik düğmeleri de sayılır.
      const type = cards.length === 1 ? cards[0].dataset.activity : '';
      if (type === 'pinned_message') activityKinds.set(island, 'pin');
      else if (type === 'poll' || type === 'prediction') activityKinds.set(island, type);
      else activityKinds.delete(island);
    } else if (!counter && !island.querySelector('[data-detail],[data-handle]')) {
      activityKinds.delete(island);
    }
    if (!counter) return;
    const label = counter.querySelector('[data-slot="button-label"]')?.textContent.trim();
    if (label !== '+1') activityKinds.delete(island);
    if (!island.closest('[data-kch-popunit]')) return;
    const kind = activityKinds.get(island);
    if (!kind) counter.removeAttribute('data-kch-activity');
    else if (counter.dataset.kchActivity !== kind) counter.dataset.kchActivity = kind;
  }

  // Kapalı +1 üzerinde tür bilgisi yok. Yalnızca +2 → +1 geçişinde
  // Kick'in liste tutamacını kullan. Etkinlik veya işlem düğmelerine tıklama.
  function readRemainingActivity(chat, island, handle) {
    const observer = new MutationObserver(() => {
      if (island.querySelector(':scope > [data-detail]')) finish(false);
      else if (island.querySelector(':scope > [data-activities] [data-activity]') &&
               island.querySelector(':scope > button[data-handle][aria-expanded="true"]')) finish(true);
    });
    const timeout = setTimeout(() => finish(true), 700);
    function finish(restore) {
      if (chat.finishActivityRead !== finish) return;
      chat.finishActivityRead = null;
      observer.disconnect();
      clearTimeout(timeout);
      island.removeAttribute('data-kch-reading-activity');
      if (!restore || !chat.unit.contains(island) || island.querySelector(':scope > [data-detail]')) return;
      syncActivityIcon(island);
      const close = island.querySelector(':scope > button[data-handle][aria-expanded="true"]');
      if (close) clickIslandHandle(chat, close);
    }
    chat.finishActivityRead = finish;
    island.setAttribute('data-kch-reading-activity', '');
    observer.observe(island, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-expanded','data-activity'] });
    clickIslandHandle(chat, handle);
  }

  function clickIslandHandle(chat, handle) {
    chat.autoPinClick = true;
    try { handle.click(); } finally { chat.autoPinClick = false; }
  }

  // Kick'in yeni etkinlik kutusu. Sayaç tek başına sabitli mesaj anlamına gelmez.
  function syncPopPin(chat) {
    const island = chat.unit.querySelector('#channel-chatroom [data-island]');
    syncActivityIcon(island);
    if (chat.finishActivityRead) return;
    const label = island?.querySelector(':scope > [data-minimised-row] > button [data-slot="button-label"]')?.textContent.trim();
    const wasPair = chat.pairIsland === island;
    chat.pairIsland = label === '+2' ? island : null;
    if (wasPair && label === '+1' && !activityKinds.has(island) && !fsChatHidden &&
        !island.matches('[data-off],[data-away],:focus-within') &&
        !island.querySelector('[data-detail],[data-activities],[data-alert],[data-waiting],[data-expanded]')) {
      const handle = island.querySelector(':scope > button[data-handle][data-minimised][aria-expanded="false"]:enabled');
      if (handle) {
        readRemainingActivity(chat, island, handle);
        return;
      }
    }
    if (!island || !island.querySelector(':scope > button[data-handle]')) {
      chat.restoreIsland = null;
      chat.islandPin = null;
      chat.pinOpening = false;
      return;
    }
    if (island.matches('[data-off],[data-away]') || island.querySelector(':scope > [data-detail]')) return;
    const list = island.querySelector(':scope > [data-activities]');
    const handle = island.querySelector(':scope > button[data-handle][aria-expanded="true"]');
    if (!list || !handle || handle.disabled) return;
    const pin = list.querySelector('button[data-activity="pinned_message"]');
    if (!pin || list.querySelector('[data-activity]:not([data-activity="pinned_message"])')) {
      chat.pinOpening = false;
      chat.restoreIsland = null;
      return;
    }
    const key = pin.parentElement.querySelector('p')?.textContent.trim();
    if (!key) return;
    const manual = chat.pinOpening;
    chat.pinOpening = false;
    if (manual || key === chat.islandPin) {
      chat.islandPin = key;
      return;
    }
    chat.islandPin = key;
    chat.restoreIsland = island;
    clickIslandHandle(chat, handle);
  }

  // Sabitlenmiş mesajı (yeni ise) Kick'in kendi "gizle" düğmesiyle kapatır
  function popTick() {
    if (!fsChat || fsChat.mode !== 'popup') return;
    // Ödül / etkinlik kartı açık gelirse bir kez daraltılır (ayrıntı isteyen başlığa tıklayıp açar)
    try {
      const ab = fsChat.unit.querySelector('.z-absolute.overflow-hidden button[class*="accordion"][aria-expanded="true"]');
      if (ab) {
        const key = (ab.textContent || '').trim().slice(0, 60);
        const seen = fsChat.accSeen || (fsChat.accSeen = new Set());
        if (!seen.has(key)) { seen.add(key); ab.click(); }
      }
    } catch (err) { /* yoksay */ }
    syncPopPin(fsChat);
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

  // Pop-up sohbeti oynatıcıya taşı ve taşıma / boyutlandırma tutamaçlarını bağla.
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
    bindFsControls(fsChat);
    Object.assign(fsChat, { handle, resizer, setW: applyPop, pinSeen: '' });
    fs.setAttribute('data-kch-noanim', '1'); // ilk yerleşimde kayma animasyonu olmasın
    applyPop();
    requestAnimationFrame(() => requestAnimationFrame(() => fs.removeAttribute('data-kch-noanim')));
    fsChat.ro = new ResizeObserver(applyPop);
    fsChat.ro.observe(fs);
    popTick();
    fsChat.timer = setInterval(popTick, 350);
  }

  // =====================================================================
  // [13] Sohbet modları ve geçişler
  // =====================================================================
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
    if (hidden) fsChat?.finishActivityRead?.(true);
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
    const { unit, parent, next, container, ro, marked, onClick, openBtn, handle, resizer, timer } = fsChat;
    clearTimeout(fsChat.animTimer);
    fsChat.finishActivityRead?.(true);
    const pinAutoHid = fsChat.pinAutoHid;
    const restoreIsland = fsChat.restoreIsland;
    fsChat = null;
    if (ro) ro.disconnect();
    ['data-kch-anim', 'data-kch-slide', 'data-kch-notrans'].forEach((a) => container.removeAttribute(a));
    if (onClick) unit.removeEventListener('click', onClick, true);
    openBtn.remove();
    if (handle) handle.remove();
    if (resizer) resizer.remove();
    if (timer) clearInterval(timer);
    const pinRestore = !!(pinAutoHid);
    marked.forEach((c) => c.removeAttribute('data-kch-ovl'));
    container.removeAttribute('data-kch-fs');
    container.removeAttribute('data-kch-pop');
    container.removeAttribute('data-kch-pop-clear');
    container.removeAttribute('data-kch-unlock');
    container.removeAttribute('data-kch-resize');
    container.removeAttribute('data-kch-noanim');
    container.removeAttribute('data-kch-dragging');
    ['--kch-chat-w', '--kch-fs-w', '--kch-px', '--kch-py', '--kch-pw', '--kch-ph', '--kch-pa', '--kch-pb', '--kch-pyi', '--kch-rx', '--kch-ry'].forEach((v) => container.style.removeProperty(v));
    container.removeAttribute('data-kch-side');
    if (unit.hasAttribute('data-kch-unit')) paintColumn(unit, { name: 'kick' });
    unit.removeAttribute('data-kch-unit');
    unit.removeAttribute('data-kch-popunit');
    if (parent.isConnected) parent.insertBefore(unit, next && next.parentNode === parent ? next : null);
    else unit.remove();
    if (restoreIsland && unit.isConnected && unit.contains(restoreIsland)) {
      restoreIsland.querySelector(':scope > button[data-handle][data-minimised][aria-expanded="false"]')?.click();
    }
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
    closeDraft();
    closeArchive();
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

  // =====================================================================
  // [14] Ortak pencere ve mesaj öğeleri
  // =====================================================================
  // Ortak pencere iskeleti: #id, .kch-root ve içerik; tam ekran kutusuna (getHost) eklenir
  function createWindow(id, htmlParts, extraClass) {
    const w = document.createElement('div');
    w.id = id;
    w.className = 'kch-root' + (extraClass ? ' ' + extraClass : '');
    styleWindow(w);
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

  // =====================================================================
  // [15] Canlı mesaj düğmeleri
  // =====================================================================
  const LIVE_MODE_KEY = 'kch_live_mode';
  const LIVE_DELAY_MS = 400;
  const LIVE_MODES = ['hover', 'arrow', 'off'];
  const LIVE_LABELS = { hover: 'liveHover', arrow: 'liveArrow', off: 'switchOff' };
  const normalizeLiveMode = value => LIVE_MODES.includes(value) ? value : 'hover';
  let liveMode = normalizeLiveMode(GM_getValue(LIVE_MODE_KEY, 'hover'));
  let pendingLive = null;
  const liveRows = new WeakMap();
  let liveBar = null;
  const liveSig = m => JSON.stringify([m.name, m.timeLabel, m.text, m.reply]);

  function liveEntry(row, slug, msg) {
    const key = ukey(msg.name), data = load(slug);
    const sig = liveSig(msg), prev = liveRows.get(row);
    if (prev && prev.slug === slug && prev.sig === sig) return prev.entry;

    // Geçmişte varsa panelle aynı zaman damgasını kullan. Kayıt kapalıysa
    // yalnızca yıldız tıklandığında favori yazılır, kullanıcı geçmişi oluşturulmaz.
    const now = Date.now(), minute = labelMinutes(msg.timeLabel);
    const date = new Date(now);
    if (minute >= 0) {
      date.setHours(Math.floor(minute / 60), minute % 60, 0, 0);
      if (+date > now + 120000) date.setDate(date.getDate() - 1);
    }
    const user = getUser(data, key);
    const same = (ts, text, reply) => text === msg.text && (reply || '') === msg.reply &&
      Math.abs(ts - date.getTime()) < (minute < 0 ? 60000 : 180000);
    let entry;
    if (user) {
      for (let i = user.msgs.length - 1; i >= 0; i--) {
        const m = user.msgs[i];
        if (m[0] < date.getTime() - 180000) break;
        if ((!m[3] || m[3] === msg.timeLabel) && same(m[0], m[1], m[2])) { entry = m; break; }
      }
    }
    if (!entry) {
      const fav = data.favs.find(f => f.k === key && same(f.ts, f.t, f.r) &&
        (f.liveIndex == null || f.liveIndex === row.dataset.index));
      let ts = fav ? fav.ts : date.getTime();
      if (!fav) {
        while (favIndex(data, key, ts) >= 0 || (user && user.msgs.some(m => m[0] === ts))) ts++;
      }
      entry = [ts, msg.text, msg.reply, msg.timeLabel];
    }
    liveRows.set(row, { slug, sig, entry });
    return entry;
  }

  function hideLiveBar() {
    if (pendingLive) {
      clearTimeout(pendingLive.timer);
      pendingLive = null;
    }
    if (!liveBar) return;
    liveBar.row.querySelector('.kch-live-arrow')?.setAttribute('aria-expanded', 'false');
    liveBar.bar.remove();
    liveBar = null;
  }

  function placeLiveBar(row, bar) {
    const block = rowBlock(row);
    if (!block) { hideLiveBar(); return; }
    if (block.firstChild !== bar) block.prepend(bar);
  }

  function showLiveBar(row) {
    hideLiveBar();
    if (!row || !row.isConnected || isDisabled()) return;
    const msg = parseRow(row, true);
    if (!msg) return;
    const slug = channelSlug(), key = ukey(msg.name);
    const entry = liveEntry(row, slug, msg);
    const bar = h('span', 'kch-live-tools');
    const copy = copyBtn(msg.text);
    const star = starBtn(slug, key, entry, favIndex(load(slug), key, entry[0]) >= 0);
    const sig = liveSig(msg);
    liveBar = { row, bar, sig, slug };
    row.querySelector('.kch-live-arrow')?.setAttribute('aria-expanded', 'true');
    bar.append(copy, star);
    if (TRANS_CAN) bar.appendChild(txButton(()=>translateRow(row,true)));
    for (const btn of [copy, star]) btn.setAttribute('aria-label', btn.title);
    for (const type of ['pointerdown','mousedown','mouseup','pointerup']) {
      bar.addEventListener(type, e => { e.stopPropagation(); if (type === 'mousedown') e.preventDefault(); });
    }
    bar.addEventListener('click', e => {
      const current = row.isConnected && parseRow(row, true);
      if (!current || isDisabled() || slug !== channelSlug() || liveSig(current) !== sig) {
        e.stopImmediatePropagation();
        hideLiveBar();
      }
    }, true);
    star.onclick = e => {
      e.stopPropagation();
      learnEmotes(slug, msg.emotes);
      const on = toggleFav(slug, key, entry, msg.name, row.dataset.index);
      star.classList.toggle('kch-on', on);
      star.title = tr(on ? 'favRemove' : 'favAdd');
      star.setAttribute('aria-label', star.title);
      star.innerHTML = on ? ICON.starOn : ICON.star;
      renderPanelIfOpen();
    };
    placeLiveBar(row, bar);
  }

  function ensureLiveArrow(row) {
    if (!row.isConnected) return;
    const block = rowBlock(row);
    let arrow = row.querySelector('.kch-live-arrow');
    if (!block) { arrow?.remove(); return; }
    if (!arrow) {
      arrow = h('button', 'kch-live-arrow');
      arrow.type = 'button';
      arrow.innerHTML = svgIcon('<path d="m9 5 7 7-7 7"/>', 12, 'currentColor', 2.5);
      arrow.onclick = e => {
        e.preventDefault();
        e.stopPropagation();
        if (liveMode !== 'arrow' || liveBar?.row === row) hideLiveBar();
        else showLiveBar(row);
      };
      for (const type of ['pointerdown','mousedown','mouseup','pointerup']) {
        arrow.addEventListener(type, e => e.stopPropagation());
      }
    }
    arrow.setAttribute('aria-label', tr('liveButtons'));
    arrow.setAttribute('aria-expanded', String(liveBar?.row === row));
    if (arrow.parentNode !== block) block.prepend(arrow);
  }

  function refreshLiveTools() {
    hideLiveBar();
    if (liveMode === 'arrow' && !isDisabled()) {
      document.querySelectorAll(ROW_SEL).forEach(ensureLiveArrow);
    } else {
      document.querySelectorAll('.kch-live-arrow').forEach(arrow => arrow.remove());
    }
  }

  function setLiveMode(value, remote = false) {
    liveMode = normalizeLiveMode(value);
    if (!remote) GM_setValue(LIVE_MODE_KEY, liveMode);
    refreshLiveModeRow();
    refreshLiveTools();
  }

  function waitForLiveRow(row) {
    hideLiveBar();
    const msg = parseRow(row, true);
    if (!msg) return;
    pendingLive = { row, slug: channelSlug(), sig: liveSig(msg) };
    pendingLive.timer = setTimeout(() => {
      if (!row.isConnected || !row.matches(':hover') || isDisabled() ||
          pendingLive.slug !== channelSlug()) return hideLiveBar();
      const current = parseRow(row, true);
      if (!current) return hideLiveBar();
      if (liveSig(current) !== pendingLive.sig) return waitForLiveRow(row);
      showLiveBar(row);
    }, LIVE_DELAY_MS);
  }

  // Kick aynı DOM satırını yeni mesaj için kullanabilir. Yeni mesajda bekleme süresini sıfırla.
  function syncActiveTools() {
    const active = pendingLive || liveBar;
    if (!active) return;
    const { row, sig, slug } = active;
    if (!row.isConnected || slug !== channelSlug() || isDisabled()) return hideLiveBar();
    if (!dirtyRows.has(row)) return;
    const current = parseRow(row, true);
    if (!current) return hideLiveBar();
    if (liveSig(current) !== sig) {
      if (liveMode === 'hover' && row.matches(':hover')) waitForLiveRow(row);
      else hideLiveBar();
    } else if (liveBar) {
      placeLiveBar(row, liveBar.bar);
    }
  }

  function bindLiveTools() {
    document.addEventListener('pointerover', e => {
      if (liveMode !== 'hover' || e.pointerType === 'touch' || !(e.target instanceof Element)) return;
      const row = e.target.closest(ROW_SEL);
      if (!row || row === pendingLive?.row || row === liveBar?.row || isDisabled()) return;
      waitForLiveRow(row);
    }, true);
    document.addEventListener('pointerout', e => {
      if (liveMode !== 'hover') return;
      const active = pendingLive || liveBar;
      if (active && (!(e.relatedTarget instanceof Node) || !active.row.contains(e.relatedTarget))) hideLiveBar();
    }, true);
    document.addEventListener('click', e => {
      if (liveMode === 'arrow' && liveBar && !liveBar.row.contains(e.target)) hideLiveBar();
    }, true);
    window.addEventListener('blur', hideLiveBar);
    window.addEventListener('pagehide', hideLiveBar);
  }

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
  // [16] Kullanıcı geçmişi paneli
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
      withContext(row, slug, key, m, u.name);
      row.appendChild(starBtn(slug, key, m, favIndex(data, key, ts) >= 0));
      row.appendChild(copyBtn(text));
      txHistory(row,text,reply);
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
      scheduleSave(s, current => { delete current.users[k]; });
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
    if (!chainFav && !chainCtx?.source) closeChain(true);
    stopDocking();
    if (panel) { panel.remove(); panel = null; }
  }

  // =====================================================================
  // [17] Yanıt zinciri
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
    const data = chainCtx.snapshot || load(chainCtx.slug);
    const me = chainCtx.sender || getUser(data, chainCtx.lk);
    if (!chainCtx.source && me && !me.msgs.includes(chainSel)) {
      const old = chainSel;
      const match = me.msgs.find(m => old.every((v, i) => m[i] === v));
      if (!match) { closeChain(); return; }
      chainSel = match;
    }
    if (!me || !chainSel) { closeChain(); return; }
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
      if (it.color) nick.classList.add('kch-nick-color');
      nick.style.color = it.color || 'var(--kch-text,#efeff1)';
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
    if (!chainEl || chainTimer || chainCtx?.source) return;
    chainTimer = setTimeout(() => { chainTimer = null; renderChain(); }, 600);
  }

  // Zincir penceresi panelin soluna, yer yoksa sağına, o da yoksa altına/üstüne konur
  function placeChain() {
    const anchor = chainCtx?.source || (chainFav ? favEl : panel);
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
    chainCtx?.row?.classList.remove('ka-chain-open');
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

  function toggleChain(slug, lk, entry, fromFav, extra) {
    if (chainSel === entry && chainCtx?.source === extra?.source) { closeChain(); return; }
    chainCtx?.row?.classList.remove('ka-chain-open');
    chainFav = !!fromFav;
    chainSel = entry;
    chainCtx = { slug, lk, ...extra };
    if (!chainEl) createChainWindow();
    if (extra) {
      extra.row.classList.add('ka-chain-open');
      if (chainEl.parentNode === extra.source.parentNode) extra.source.parentNode.appendChild(chainEl);
    }
    chainEl.querySelector('.kch-clist').dataset.init = '';
    renderChain();
    renderOpenLists(); // seçili satırı vurgula
  }

  // =====================================================================
  // [18] Favoriler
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
    favIdx = null;
    const m = getFavIdx();
    if (n > 0) m[slug] = n; else delete m[slug];
    writeMap(FAVIDX_KEY, m);
  }

  function toggleFav(slug, key, m, displayName, liveIndex) {
    const data = load(slug);
    const i = favIndex(data, key, m[0]);
    if (i >= 0) data.favs.splice(i, 1);
    else {
      const u = getUser(data, key);
      data.favs.push({ k: key, n: displayName || (u ? u.name : key), ...(liveIndex == null || u ? {} : { liveIndex }), ts: m[0], t: m[1], r: m[2] || '', at: Date.now() });
    }
    pendingFavs.add(slug);
    setFavCount(slug, data.favs.length);
    const fav = i < 0 ? data.favs[data.favs.length - 1] : null;
    const ts = m[0];
    scheduleSave(slug, current => {
      const index = favIndex(current, key, ts);
      if (fav && index < 0) current.favs.push(fav);
      if (!fav && index >= 0) current.favs.splice(index, 1);
    });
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
      if (u && u.color) who.classList.add('kch-nick-color');
      who.style.color = (u && u.color) || 'var(--kch-text,#efeff1)';
      row.appendChild(who);
      row.appendChild(h('span', 'kch-time', fmtDate(f.ts) + ' ' + fmtTime(f.ts)));
      row.appendChild(document.createElement('br'));
      appendRich(row, f.t, emotes, false);
      withContext(row, slug, f.k, [f.ts,f.t,f.r], (u && u.name) || f.n || f.k);
      const st = starBtn(slug, f.k, [f.ts, f.t, f.r], true);
      st.onclick = (e) => { e.stopPropagation(); toggleFav(slug, f.k, [f.ts, f.t, f.r]); renderPanelIfOpen(); };
      row.appendChild(st);
      row.appendChild(copyBtn(f.t));
      txHistory(row,f.t,f.r);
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

  // =====================================================================
  // [19] Ayarlar ve sürüm karşılaştırması
  // =====================================================================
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

  // =====================================================================
  // [20] Deneysel reklam engelleme
  // =====================================================================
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
    const asw = adEl.querySelector('.kch-sw-ad'), hcb = adEl.querySelector('.kch-cb-adhud'), crow = adEl.querySelector('.kch-cbrow');
    const paintC = () => hcb.setAttribute('aria-checked', adHud ? 'true' : 'false');
    syncSwitch(asw, adOn); paintC();
    asw.onclick = () => { setAdblock(!adOn); syncSwitch(asw, adOn); };
    hcb.onclick = () => { adHud = !adHud; try { GM_setValue(ADHUD_KEY, adHud); } catch (e) { /* yoksay */ } paintC(); adHudRender(); };
    crow.style.cursor = 'pointer';
    crow.onclick = (e) => { if (!e.target.closest('.kch-cb')) hcb.click(); }; // yazıya tıklayınca da kutucuk değişir
    adUpdateStat();
    document.addEventListener('pointerdown', onAdOutsidePointer, true);
  }

  // =====================================================================
  // [21] Güncelleme, tema ve dil seçimi
  // =====================================================================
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
  function updateThemeChoice(button) {
    const selected = button.dataset.themeChoice === theme;
    button.classList.toggle('kch-cur', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.querySelector('.kch-ucount').textContent = selected ? '✓' : '';
  }

  function openThemeWindow(rect, up) {
    saveTip('gradient', 'opened');
    setEl = createWindow('kch-themes', [
      '<div class="kch-head"><button class="kch-x kch-back" data-i18n-title="back">', ICON.back, '</button>',
      '<span class="kch-title kch-plain" data-i18n="theme"></span>',
      '<button class="kch-x kch-close" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-setbody"></div>',
    ], 'kch-anim-' + (up ? 'up' : 'down'));
    const back = () => {
      backToMenu();
      setEl?.querySelector('.kch-s-theme')?.focus({ preventScroll: true });
    };
    setEl.querySelector('.kch-back').onclick = back;
    setEl.querySelector('.kch-close').onclick = closeSettings;
    const list = setEl.querySelector('.kch-setbody');
    for (const value of THEMES) {
      const button = h('button', 'kch-uitem');
      button.type = 'button';
      button.dataset.themeChoice = value;
      if (isGradient(value)) button.classList.add('kch-gradient-choice');
      const label = h('span', '', tr(THEME_LABELS[value]));
      label.dataset.i18n = THEME_LABELS[value];
      const mark = h('span', 'kch-ucount');
      mark.setAttribute('aria-hidden', 'true');
      button.append(label, mark);
      updateThemeChoice(button);
      button.onclick = () => {
        const changed = value !== theme;
        applyTheme(value);
        if (changed) GM_setValue(THEME_KEY, value);
        back();
      };
      list.appendChild(button);
    }
    placeBeside(setEl, rect, up, 260);
    list.querySelector('.kch-cur').focus();
    document.addEventListener('pointerdown', onSetOutsidePointer, true);
  }

  function openSettingsWindow(rect, up) {
    closeSettings();
    fromSettingsRet = null;
    const canUpd = typeof GM_xmlhttpRequest === 'function';
    setEl = createWindow('kch-settings', [
      '<div class="kch-head"><button class="kch-x kch-back" data-i18n-title="back">', ICON.back, '</button>', ICON.gear,
      '<span class="kch-title kch-plain" data-i18n="menuSettings"></span>',
      '<button type="button" class="kch-x kch-s-tour" data-i18n-title="introHelp">', ICON.help, '</button>',
      '<button class="kch-x kch-close" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-setbody">',
      '<button type="button" class="kch-menu-btn kch-s-theme"><span data-i18n="theme"></span><span class="kch-valbtn" aria-live="polite" data-i18n="', THEME_LABELS[theme], '"></span></button>',
      '<button type="button" class="kch-menu-btn kch-s-lang"><span data-i18n="menuLang"></span><span class="kch-mi-ico">', ICON.globe, '</span></button>',
      '<button type="button" class="kch-menu-btn ka-open-stats"><span data-i18n="arStats"></span><span class="kch-mi-ico">', ICON.storageInfo, '</span></button>',
      '<button type="button" class="kch-menu-btn kch-s-bak"><span data-i18n="backupTitle"></span><span class="kch-mi-ico">', ICON.backup, '</span></button>',
      '<button type="button" class="kch-menu-btn kch-s-debug"><span data-i18n="arDebug" data-i18n-title="menuDebug"></span><span class="kch-mi-ico">', ICON.download, '</span></button>',
      canUpd ? '<button type="button" class="kch-menu-btn kch-s-upd"><span class="kch-updtxt" data-i18n="updCheck"></span><span class="kch-mi-ico">' + ICON.refresh + '</span></button>' : '',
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
    setEl.querySelector('.ka-open-stats').onclick = () => { closeSettings(); openArchive(true); };
    setEl.querySelector('.kch-s-debug').onclick = downloadDebug;
    setEl.querySelector('.kch-s-lang').onclick = from(openLangWindow);
    setEl.querySelector('.kch-s-theme').onclick = from(openThemeWindow);
    addNewBadge(setEl.querySelector('.kch-s-theme'), 'gradient');
    setEl.querySelector('.kch-s-tour').onclick = () => { closeSettings(); openIntro(); };
    const ub = setEl.querySelector('.kch-s-upd');
    if (ub) {
      const txt = ub.querySelector('.kch-updtxt');
      let found = false;
      const say = (k, vars, green) => { txt.removeAttribute('data-i18n'); txt.textContent = tr(k, vars); txt.style.color = green ? 'var(--kch-accent,#53fc18)' : ''; };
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

  // ---- Dil seçimi ----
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

  // =====================================================================
  // [22] Kısa rehber
  // =====================================================================
  let introSeen = false;
  try { introSeen = !!GM_getValue(INTRO_KEY, false); } catch (e) { /* yoksay */ }

  const inPlayerLayout = () => !!(document.fullscreenElement || document.webkitFullscreenElement ||
    document.querySelector('[data-theatre="true"]'));
  let playerButtonOffset = null;
  function playerBounds() {
    const box = (document.getElementById('injected-embedded-channel-player-video') ||
      document.querySelector('video'))?.getBoundingClientRect();
    return box?.width && box.height ? box : { right: innerWidth, bottom: innerHeight };
  }
  function visibleButtonRect(btn) {
    const r = btn?.getBoundingClientRect();
    if (!r?.width || !r.height || r.right <= 0 || r.bottom <= 0 || r.left >= innerWidth || r.top >= innerHeight ||
        btn.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) === false) return null;
    return r;
  }

  function rememberPlayerButton(btn) {
    const r = visibleButtonRect(btn);
    if (!r) return false;
    const box = playerBounds();
    playerButtonOffset = { x: box.right - r.right, y: box.bottom - r.bottom, w: r.width, h: r.height };
    return true;
  }
  function tourBtn() {
    if (!inPlayerLayout()) {
      introEl.querySelector('#kch-tour-anchor')?.remove();
      const nav = document.getElementById(NAV_BTN_ID);
      return nav?.getClientRects().length ? nav : null;
    }
    // Kick çubuk gizlenince düğmeyi DOM'dan kaldırıyor. Tur boyunca yerini koru.
    const visible = rememberPlayerButton(document.getElementById(PLAYER_BTN_ID));
    let marker = introEl.querySelector('#kch-tour-anchor');
    if (!marker) {
      marker = h('img');
      marker.id = 'kch-tour-anchor';
      marker.alt = '';
      marker.src = LOGO;
      marker.style.cssText = 'position:fixed;pointer-events:none;object-fit:contain;padding:6px;box-sizing:border-box';
      introEl.prepend(marker);
    }
    const box = playerBounds();
    const { x, y, w, h: height } = playerButtonOffset || { x: 260, y: 8, w: 36, h: 36 };
    Object.assign(marker.style, {
      width: w + 'px', height: height + 'px',
      left: Math.max(8, Math.min(innerWidth - w - 8, box.right - x - w)) + 'px',
      top: Math.max(8, Math.min(innerHeight - height - 8, box.bottom - y - height)) + 'px',
      opacity: !visible && TOUR[introIdx].get === tourBtn ? '1' : '0'
    });
    return marker;
  }
  const tourRow = (i) => () => ctrlEl && ctrlEl.querySelectorAll('.kch-trow')[i];
  const tourSel = (q) => () => ctrlEl && ctrlEl.querySelector(q);
  // ctrl: kontrol penceresi açık olmalı; tab: o sekme seçili olmalı; get: vurgulanacak öğe (yoksa ekranın ortasında anlatılır)
  const paneSel = (q) => () => ctrlEl && ctrlEl.querySelector('.kch-tabpane[data-pane="fs"] ' + q);
  const TOUR = [
    { title: () => 'KickChatFeatures', body: 'tourB0', closeCtrl: true, first: true },
    { title: () => tr('guideTitle'), body: 'guideLive', demo: 'live', closeCtrl: true },
    { title: () => 'KickChatFeatures', body: 'tourB1', get: tourBtn, closeCtrl: true },
    { title: () => 'KickChatFeatures', body: 'tourB2', ctrl: true, tab: 'history', get: tourSel('.kch-tabseg') },
    { title: () => tr('tourT3'), body: 'tourB3', ctrl: true, tab: 'history', get: tourRow(0) },
    { title: () => tr('recordAll'), body: 'tourB4', hint: 'tourH4', ctrl: true, tab: 'history', get: tourRow(1) },
    { title: () => tr('tabHistory'), body: 'guideStatus', ctrl: true, tab: 'history', get: tourSel('.ka-health') },
    { title: () => tr('liveButtons'), body: 'guideButtons', ctrl: true, tab: 'history', get: tourSel('.kch-live-mode') },
    { title: () => tr('arSearch'), body: 'guideSearch', ctrl: true, tab: 'history', get: tourSel('.ka-open-search') },
    { title: () => tr('arContext'), body: 'guideContext', demo: 'context', ctrl: true, tab: 'history', get: tourSel('.ka-open-search') },
    { title: () => tr('downloadChannel'), body: 'tourB5', ctrl: true, tab: 'history', get: tourSel('.kch-m-dl') },
    { title: () => tr('favTitle'), body: 'guideFav', ctrl: true, tab: 'history', get: tourSel('.kch-m-fav') },
    { title: () => tr('menuFind'), body: 'tourB7', ctrl: true, tab: 'history', get: tourSel('.kch-m-find') },
    { title: () => tr('fsMode'), body: 'tourB11', ctrl: true, tab: 'fs', get: paneSel('.kch-seg') },
    { title: () => tr('fsColSettings'), body: 'tourB8', ctrl: true, tab: 'fs', get: paneSel('[data-fsmode=column]') },
    { title: () => tr('fsPopSettings'), body: 'tourB17', ctrl: true, tab: 'fs', get: paneSel('[data-fsmode=popup]') },
    ...(TRANS_CAN ? [
      { title: () => tr('transOn'), body: 'tourTr1', ctrl: true, tab: 'trans', get: tourSel('.kch-tabpane[data-pane="trans"] .kch-trow') },
      { title: () => tr('txGo'), body: 'guideTranslate', demo:'translate', ctrl:true, tab:'trans', get:tourSel('.tx-main') },
      { title: () => tr('transTarget'), body: 'txGuide', ctrl: true, tab: 'trans', get: tourSel('.kch-tabpane[data-pane="trans"] .kch-tselwrap') },
      { title: () => tr('transEngine'), body: 'tourTr4', ctrl: true, tab: 'trans', get: tourSel('.kch-tabpane[data-pane="trans"] .kch-engwrap') },
      { title: () => tr('txReply'), body:'guideQuote', ctrl:true, tab:'trans', get:tourSel('.tx-reply') },
      { title: () => tr('txExcept'), body:'txNote', ctrl:true, tab:'trans', get:tourSel('.tx-fold:not(.tx-words) summary') },
      { title: () => tr('transSkip'), body: 'tourTr3', ctrl: true, tab: 'trans', get: tourSel('.kch-tabpane[data-pane="trans"] .kch-transin:not(.kch-deeplkey)') },
      { title: () => tr('txDraft'), body:'guideDraft', ctrl:true, tab:'trans', get:tourSel('.tx-compose') },
    ] : []),
    ...(AD_CAN ? [
      { title: () => tr('adBlock'), body: 'tourAd', ctrl: true, get: tourSel('.kch-hshield') },
    ] : []),
    // Ayarlar menüsündeki sırayı izleyip başlıktaki rehber simgesiyle bitir.
    { title: () => tr('menuSettings'), body: 'tourBSet', ctrl: true, get: tourSel('.kch-hset') }, // önce düğme gösterilir, sonraki adımda pencere açılır
    { title: () => tr('theme'), body: 'guideTheme', win: 'set', get: () => setEl?.querySelector('.kch-s-theme') },
    { title: () => tr('menuLang'), body: 'tourB9', win: 'set', get: () => setEl && setEl.querySelector('.kch-s-lang') },
    { title: () => tr('arStats'), body:'guideStats', win:'set', get:()=>setEl?.querySelector('.ka-open-stats') },
    { title: () => tr('backupTitle'), body: 'tourB14', win: 'set', get: () => setEl && setEl.querySelector('.kch-s-bak') },
    { title: () => tr('menuBackup'), body: 'tourB15', win: 'bak', get: () => bakEl && bakEl.querySelector('.kch-b-save') },
    { title: () => tr('menuRestore'), body: 'tourB16', win: 'bak', get: () => bakEl && bakEl.querySelector('.kch-b-load') },
    { title: () => tr('arDebug'), body:'guideDebug', win:'set', get:()=>setEl?.querySelector('.kch-s-debug') },
    ...(typeof GM_xmlhttpRequest === 'function' ? [
      { title: () => tr('updCheck'), body: 'tourSUpd', win: 'set', get: () => setEl && setEl.querySelector('.kch-s-upd') },
    ] : []),
    { title: () => tr('introHelp'), body: 'tourB10', win: 'set', get: () => setEl && setEl.querySelector('.kch-s-tour') },
  ];

  let tourOrigTab = null;
  function restoreTourMode() {
    if (tourOrigTab) ctrlTab = tourOrigTab;
    tourOrigTab = null;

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
  function placeTourPanel() {
    const anchor = tourBtn();
    if (!anchor) return;
    if (ctrlEl) return placeControlWindow(anchor);
    openControlWindow(anchor);
    getHost().appendChild(introEl);
  }

  function placeIntro() {
    if (!introEl) return;
    const step = TOUR[introIdx];
    const marker = introEl.querySelector('#kch-tour-anchor');
    if (marker && step.get !== tourBtn) marker.style.opacity = '0';
    if (step.ctrl) placeTourPanel();
    const el = step.get ? step.get() : null;
    const scrollBox = el?.closest('.kch-tabpane,.kch-setbody,.kch-bakbody');
    if (scrollBox) {
      const b = scrollBox.getBoundingClientRect(), t = el.getBoundingClientRect();
      if (t.top < b.top) scrollBox.scrollTop -= b.top - t.top + 5;
      else if (t.bottom > b.bottom) scrollBox.scrollTop += t.bottom - b.bottom + 5;
    }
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
    top = clamp(top,8,Math.max(8,vh-th-8));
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
        if (!ctrlEl && !setEl && !bakEl) placeTourPanel();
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
        placeTourPanel();
        delay = 140;
      }
      if (ctrlEl && step.tab && ctrlTab !== step.tab) {
        const tabBtn = ctrlEl.querySelector('.kch-tab[data-tab="' + step.tab + '"]');
        if (tabBtn) { tabBtn.click(); delay = 280; }
      }
      if (ctrlEl && step.tab==='trans') {
        const words = ctrlEl.querySelector('.tx-words');
        if (words) words.open = step.body==='tourTr3';
        const excluded = ctrlEl.querySelector('.tx-fold:not(.tx-words)');
        if (excluded) excluded.open = step.body==='txNote';
      }
      if (ctrlEl && step.mode && fsSet.mode !== step.mode) { setFsMode(step.mode); delay = Math.max(delay, 80); } // adımın gösterdiği şekle geç
    }
    introEl.querySelector('h4 span').textContent = step.title();
    const bodyEl = introEl.querySelector('p');
    setRich(bodyEl, tr(step.body));
    introEl.querySelector('.kch-example')?.remove();
    if (step.demo) {
      const demo = h('div','kch-example');
      demo.setAttribute('aria-hidden','true');
      const message = '<strong>Alex</strong><span>👋</span>';
      demo.innerHTML = step.demo === 'context' ? message + archiveIcon + ICON.copy :
        ICON.copy + ICON.star + (TRANS_CAN ? txGlyph : '') + message;
      bodyEl.before(demo);
    }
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
    tourOrigTab = ctrlTab;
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

  // =====================================================================
  // [23] Sürüm notları ve tanıtımlar
  // =====================================================================
  // Sürüm notları panel logosundan açılır. Her sürümde önemli yenilikleri FEATURE_TIPS listesine ekle.
  // Her satır: [sürüm, [TR maddeler], [EN maddeler]]; en yeni en üstte, ara (yama) sürümler yok.
  const CHANGELOG = [
    ['1.55.15', [
      'Raptiye ve etkinlik simgesi artık sağ üstte yan yana duruyor.',
      'Pop-up sohbette anket ve öngörü kartları pencereye sığar. İki etkinlikten biri bitince simge yenilenir.',
      'Pop-up sohbette raptiye geri geldi. Sabitli mesaj kartı artık içeriğine göre boyutlanıyor.',
    ], [
      'The pin and activity buttons now sit side by side in the top right.',
      'Poll and prediction cards fit the pop-up. The icon updates when one of two activities ends.',
      'The pin button is back in pop-up chat. Pinned messages now fit their content.',
    ]],
    ['1.55.11', [
      'Pop-up sohbette arka plan saydamlığı ve bulanıklık sıfırken çerçeve, gölge ve renk filtresi otomatik olarak kapanır.',
    ], [
      'The pop-up chat border, shadow and color filter now disappear when background opacity and blur are both zero.',
    ]],
    ['1.55.10', [
      'Sayfa yeniden yüklendiğinde panellerin kayıtlı tema yerine varsayılan renkte görünmesi düzeltildi.',
    ], [
      'Fixed panels showing the default colors instead of the saved theme after a reload.',
    ]],
    ['1.55.9', [
      'Pop-up sohbette anketler çubuk grafik, tahminler şapka simgesiyle gösteriliyor.',
    ], [
      'Added separate poll and prediction icons to pop-up chat.',
    ]],
    ['1.55.8', [
      'Uzun çevirilerde düğme taşmaları düzeltildi. Pop-up sohbette tahmin ve sabitli mesaj simgeleri ayrıldı.',
    ], [
      'Fixed button labels in longer translations. Pop-up chat now uses different icons for predictions and pinned messages.',
    ]],
    ['1.55.7', [
      'Sohbet kaydı ve panel yenileme sırasında yapılan gereksiz işlemler azaltıldı.',
    ], [
      'Reduced repeated work when recording chat and refreshing the panel.',
    ]],
    ['1.55.6', [
      'Pop-up sohbette raptiyenin üstte bıraktığı boşluk kaldırıldı.',
    ], [
      'Removed the extra space at the top of pop-up chat when the pin is collapsed.',
    ]],
    ['1.55.5', [
      'Pop-up sohbette küçültülen etkinlikler artık raptiye simgesiyle açılıyor.',
    ], [
      'Click the pin icon to open minimized activities in pop-up chat.',
    ]],
    ['1.55.4', [
      'Pop-up sohbette sabitli mesajların açılıp kapanması Kick’in yeni arayüzüne uyarlandı.',
    ], [
      'Fixed expanding and collapsing pinned messages in pop-up chat on the new Kick layout.',
    ]],
    ['1.55.3', [
      'Yenilik baloncuklarına sayaç ve **Tümünü Geç** eklendi. İlk kurulumda yalnızca kısa rehber gösterilir.',
    ], [
      'Added a counter and **Skip all** to feature tips. New installs only show the quick guide.',
    ]],
    ['1.55.2', [
      'Yeni özellik baloncuğuna tıklayarak ilgili ayarı doğrudan açabilirsin.',
    ], [
      'Click a feature tip to open its settings directly.',
    ]],
    ['1.55.1', [
      'Sütun chat’e dört geçişli tema eklendi. Yenilikler artık eklenti düğmesinin yanında gösteriliyor.',
    ], [
      'Added four gradient themes for column chat. New features now appear beside the extension button.',
    ]],
    ['1.55.0', [
      'Yeni özellikleri paneldeki kısa tanıtımlardan ve **YENİ** etiketlerinden keşfedebilirsin.',
    ], [
      'Discover new features with quick tips and **NEW** labels in the panel.',
    ]],
    ['1.54.1', [
      'Sinema modunda oynatıcı düğmeleri gizlendiğinde kısa rehberin sol üst köşeye kayması düzeltildi.',
    ], [
      'Fixed the guide jumping to the top left when player controls disappear in theater mode.',
    ]],
    ['1.54.0', [
      'Eklenti panellerine dört geçişli tema eklendi. Ayarlar → Tema bölümünden **İmza**, **Kutup Işıkları**, **Gece Yarısı** veya **Gün Batımı** seçebilirsin.',
    ], [
      'Added four gradient themes for extension panels. Choose Signature, Aurora, Midnight or Sunset in Settings → Theme.',
    ]],
    ['1.53.4', [
      'Sütun sohbette yazı ve emote alanı belirginleştirildi. Açık temalarda başlık, simgeler ve ipucu yazılarının okunabilirliği iyileştirildi.',
    ], [
      'Improved contrast for the chat header, emote row, message box and icons in column chat.',
    ]],
    ['1.53.3', [
      'Sütun sohbette üst panel ve sıralama kartı artık farklı tonlarla sohbetten ayrılıyor.',
    ], [
      'Adjusted the header and leaderboard shades to stand out from the chat background.',
    ]],
    ['1.53.2', [
      'Sütun sohbetin başlığı ve sıralama kartı artık seçilen sohbet rengine uyuyor.',
    ], [
      'The chat header and leaderboard now match the column chat theme.',
    ]],
    ['1.53.1', [
      'Özel renk paleti artık doğrudan Chat Teması panelinde açılıyor.',
    ], [
      'The color picker now opens inside the chat theme panel.',
    ]],
    ['1.53.0', [
      'Tam ekran sütun sohbet için Kick, Koyu, OLED, Açık ve Özel temaları eklendi.',
      'Özel temada renk seçebilir veya HEX kodu girebilirsin.',
    ], [
      'Added Kick, Dark, OLED, Light and Custom themes for fullscreen column chat.',
      'Pick a custom background color or enter a HEX code.',
    ]],
    ['1.52.6', [
      'Mesaj düğmelerinin görünme süresi 400 ms’ye çıkarıldı.',
    ], [
      'Increased the message button hover delay to 400 ms.',
    ]],
    ['1.52.5', [
      'Sütun sohbetin yeri veya genişliği değiştiğinde ayar paneli de oynatıcıdaki düğmeyle birlikte hareket ediyor.',
    ], [
      'The column chat settings panel now follows the player button when you switch sides or resize chat.',
    ]],
    ['1.52.4', [
      'Tam ekran sütun sohbetin yayına bakan köşeleri yuvarlatıldı.',
    ], [
      'Rounded the corners facing the video in fullscreen column chat.',
    ]],
    ['1.52.3', [
      'Tam ekran sütun sohbet artık Kick’in normal sohbet arka planını kullanıyor.',
    ], [
      'Fullscreen column chat now uses the same background as regular Kick chat.',
    ]],
    ['1.52.2', [
      'Pop-up sohbetin görünümü artık eklenti temasıyla değişmiyor.',
      'Ayarlar yeniden düzenlendi. Güncellenen Kısa Rehber’i başlıktaki **?** simgesinden açabilirsin.',
    ], [
      'Pop-up chat no longer changes with the extension theme.',
      'Reordered Settings and moved the updated quick guide to the **?** icon in the header.',
    ]],
    ['1.52.1', [
      'Temalar artık ayrı bir panelden doğrudan seçilebiliyor.',
    ], [
      'Choose a theme directly from the new theme panel.',
    ]],
    ['1.52.0', [
      'Ayarlara Koyu, Açık ve OLED temaları eklendi. Varsayılan tema Koyu.',
    ], [
      'Added Dark, Light and OLED themes in Settings. Dark is the default.',
    ]],
    ['1.51.5', [
      'Dar tam ekran sohbette mesajların ve yazı alanının kesilmesi düzeltildi.',
    ], [
      'Fixed clipped messages and input controls in narrow fullscreen chat.',
    ]],
    ['1.51.4', [
      'Oynatıcı kontrolleri görünürken alt köşelerdeki pop-up sohbet biraz yukarı taşındı.',
    ], [
      'Moved pop-up chat slightly higher in the bottom corners when player controls are visible.',
    ]],
    ['1.51.3', [
      'Tam ekran sütun sohbetin üstündeki boşluk kaldırıldı.',
      'Pop-up sohbette abonelik sıralaması gizlendi.',
    ], [
      'Removed the extra space above fullscreen column chat.',
      'Hid the subscription leaderboard in pop-up chat.',
    ]],
    ['1.51.2', [
      'Kick’in yeni arayüzünde tam ekran pop-up sohbetin boş görünmesi düzeltildi.',
      'Taslak çeviri düğmesi yeni mesaj yazma alanına uyarlandı.',
    ], [
      'Fixed an empty fullscreen pop-up chat after the Kick layout update.',
      'Adjusted the translation button for the new chat input.',
    ]],
    ['1.51.1', [
      'Kopyala, favorile ve çevir düğmeleri artık mesajın üzerinde 320 ms bekleyince açılır.',
      'Chat Geçmişi sekmesinden küçük ok modunu seçebilir veya sohbet mesajı düğmelerini kapatabilirsin.',
    ], [
      'Hover over a message for 320 ms to see the copy, favorite and translate buttons.',
      'In Chat History, you can switch to a small arrow or turn chat message buttons off.',
    ]],
    ['1.50.4', [
      'Sadece üzerine geldiğin mesajda soldaki düğmeler için yer açılır.',
    ], [
      'Only the hovered message makes room for the buttons on the left.',
    ]],
    ['1.50.2', [
      'Taslakta Enter ile çeviri başlatabilir, Shift+Enter ile yeni satıra geçebilirsin. Enter sohbet mesajı göndermez.',
      'Kısa rehber güncellendi. Yeni sohbet araçları, arama, konuşma bağlamı, çeviri, istatistikler ve hata ayıklama adımları eklendi.',
    ], [
      'Press Enter in the draft editor to translate, or Shift+Enter for a new line. Enter never sends the draft to chat.',
      'Updated the guided tour with chat actions, search, conversation context, translation, storage statistics and diagnostics.',
    ]],
    ['1.50.1', [
      'Sohbetteki çeviri düğmesinden açılan taslak penceresi artık düğmenin hemen üstünde gösteriliyor.',
    ], [
      'The translation preview now opens directly above the translation button in chat.',
    ]],
    ['1.50.0', [
      'Anlık Çeviri ekranı düzenlendi. Otomatik çeviriden dilleri hariç tutabilir, yanıtlanan mesajı da çevirebilirsin.',
      'Canlı sohbet, geçmiş, favoriler ve arama sonuçlarından tek mesajı çevirebilirsin.',
      'Taslağını çevirip önizle. Sohbete aktardıktan sonra gönderme kararı sende.',
      'Aynı anda gelen eş çeviri istekleri birleştiriliyor. Ayarlar değişince eski isteklerin sonuçları temizleniyor.',
    ], [
      'Streamlined translation settings. Exclude languages from automatic translation and optionally translate quoted messages.',
      'Translate individual messages in live chat, history, favorites and search results.',
      'Preview a translated draft and insert it into chat without sending it.',
      'Shared identical requests and improved queue handling and cancellation when preferences change.',
    ]],
    ['1.49.2', [
      'Kanal listesinin üstündeki arama kutusuna yazarak kanalları filtreleyebilirsin. Depolama ve istatistikler artık Ayarlar’da Yedekleme’nin altında.',
    ], [
      'Type in the channel picker to filter the list. Storage and statistics is now under Backup in Settings.',
    ]],
    ['1.49.1', [
      'Arama sonuçlarında ve konuşma bağlamında yanıt satırına tıklayarak zinciri açabilirsin. Kullanıcı adları kayıtlı renkleriyle, renk yoksa gri gösterilir.',
    ], [
      'Click replies in search results and conversation context to open the reply chain. Usernames now use their saved colors, with gray as the fallback.',
    ]],
    ['1.49.0', [
      'Tüm kanallarda metne, kullanıcıya ve tarihe göre ara. Sonuçları yanıtlarla veya favorilerle sınırla.',
      'Geçmişte ve favorilerde mesajın yanındaki simgeden ya da sağ tıklayarak önceki ve sonraki kayıtları gör.',
      'Geçmiş menüsüne depolama istatistikleri ve kayıt durumu eklendi. Hata ayıklama kaydı Ayarlar’ın en altına taşındı.',
    ], [
      'Search saved messages across channels by text, username and date. Filter by replies or favorites.',
      'Open the surrounding conversation from a message in history, favorites or search results.',
      'Added storage statistics and recording status. The compact debug log button is now at the bottom of Settings.',
    ]],
    ['1.48.3', [
      'Aynı kanalı birden çok sekmede izlerken kayıt devrinde oluşan çift mesajlara karşı ek kontrol getirildi.',
      'Ayarlar üzerinden sekme geçişlerini ve kayıt durumunu içeren hata ayıklama kaydını indirebilirsin.',
    ], [
      'Added duplicate checks during tab handoffs and when saving pending chat messages.',
      'Download a debug log with tab handoffs and save diagnostics from Settings.',
    ]],
    ['1.48.2', [
      'Kopyalama ve favori simgeleri artık mesajın sonunda, metinle aynı satırda görünüyor.',
    ], [
      'Copy and favorite icons now appear inline at the end of the message.',
    ]],
    ['1.48.1', [
      'Sohbette kopyalama ve favori düğmeleri, çok satırlı mesajlarda da yanıt düğmesinin yanında hizalanıyor.',
    ], [
      'Aligned the copy and favorite buttons with the reply button on multi-line chat messages.',
    ]],
    ['1.48.0', [
      'Kick sohbetinde mesajın üzerine gelerek sağdaki düğmelerden mesajı kopyalayabilir veya favorilerine ekleyebilirsin.',
    ], [
      'Hover over a Kick chat message to copy it or toggle it in your favorites using the buttons on the right.',
    ]],
    ['1.47.23', [
      'Kullanıcı sınırında kendi hesapların korunuyor. Tekrar kontrolü, sekmeler arası kayıt ve yedekten yükleme düzeltildi.',
    ], [
      'Your accounts are protected at the user limit. Fixed duplicate checks, cross-tab saves and backup restoration.',
    ]],
    ['1.47.22', [
      'Pop-up sohbette kaydırma çubuğunun arkası artık beyaz olmuyor; seçtiğin saydamlık ve cam görünümüne uyuyor. Fare sohbetin üzerindeyken çubuk biraz daha belirgin oluyor.',
    ], [
      'The pop-up chat\'s scrollbar track is no longer white; it follows your chosen transparency and glass look. The bar gets a bit more visible while the mouse is over the chat.',
    ]],
    ['1.47.21', [
      'Pop-up sohbette yanıtla / sabitle düğmeleri artık sohbetin dışına taşmıyor.',
      'Pop-up sohbette yayın ödül / etkinlik kartları artık saydam olmayıp okunabiliyor ve daralmış açılıyor; ayrıntı için başlığa tıklamak yeterli.',
    ], [
      'The reply / pin buttons no longer stick out of the pop-up chat.',
      'Stream reward / event cards in the pop-up chat are no longer see-through, and they now open collapsed; click the header to see the details.',
    ]],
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

  // ---- Yeni özellik baloncukları ve rozetler ----
  // Tanıtımı geçmek etiketi kaldırmaz. Etiket yalnızca ilgili ayar açıldığında kaybolur.
  function tipState() {
    try { return GM_getValue(TIPS_KEY, {}) || {}; } catch { return {}; }
  }
  function saveTip(id, status) {
    if (introEl) return;
    const state = tipState();
    if (state[id] === 'opened' || state[id] === status) return;
    try { GM_setValue(TIPS_KEY, { ...state, [id]: status }); } catch { /* depolama kapalı */ }
  }
  function addNewBadge(button, id) {
    const state = tipState();
    if (introEl || state[id] === 'opened' ||
        !FEATURE_TIPS.some(tip => tip.badge === id && state.batch?.includes(tip.id))) return;
    const badge = h('span', 'kch-new', tr('tipNew'));
    badge.dataset.i18n = 'tipNew';
    button.firstElementChild.after(badge);
  }

  // Her sürümde yeni özelliklere sabit bir kimlik, sürüm, çeviri ve doğrudan açılış ekle.
  // Eski kayıtları tut: birden fazla sürüm atlayan kullanıcılar da bu listeyi kullanır.
  const FEATURE_TIPS = [
    { id: 'columnPalette', version: '1.53.0', badge: 'columnArt', text: 'tipPalette', open(rect, up) {
      openFsSettings(rect, up);
      showColumnChoices(true);
      fsSetEl.querySelector('.kch-color-chip').click();
    } },
    { id: 'panelArtLink', version: '1.54.0', badge: 'gradient', text: 'tipPanelArt', open(rect, up) {
      openThemeWindow(rect, up);
      fromSettingsRet = { r: rect, u: up };
      setEl.querySelector('.kch-gradient-choice')?.focus();
    } },
    { id: 'columnArtLink', version: '1.55.1', badge: 'columnArt', text: 'tipColumnArt', open(rect, up) {
      openFsSettings(rect, up);
      showColumnChoices(true);
    } }
  ];
  let featureBubble = null;
  function hideFeatureBubble(dismiss = false) {
    if (dismiss && featureBubble) saveTip(featureBubble.dataset.tip, 'dismissed');
    featureBubble?.remove();
    featureBubble = null;
  }
  function syncFeatureBubble() {
    if (!introSeen || document.hidden || introEl || newsEl || ctrlEl || setEl || fsSetEl) {
      hideFeatureBubble();
      return;
    }
    const state = tipState();
    if (!state.batch?.length) return hideFeatureBubble();
    const batch = FEATURE_TIPS.filter(item => state.batch.includes(item.id));
    const pending = batch.filter(item => !state[item.id]);
    const tip = pending[0];
    if (!tip) {
      hideFeatureBubble();
      return;
    }
    const button = document.getElementById(playerMode ? PLAYER_BTN_ID : NAV_BTN_ID);
    const r = visibleButtonRect(button);
    if (!r) {
      hideFeatureBubble();
      return;
    }
    if (featureBubble?.dataset.tip !== tip.id) {
      hideFeatureBubble();
      featureBubble = createWindow('kch-feature', [
        '<button type="button" class="kch-tip-open"><span class="kch-new" data-i18n="tipNew"></span>',
        '<span data-i18n="', tip.text, '"></span></button>',
        '<div class="kch-tip-actions"><span class="kch-tip-count">', batch.length - pending.length + 1, '/', batch.length, '</span>',
        '<button type="button" class="kch-tip-skip" data-i18n="introSkip"></button>',
        pending.length > 1 ? '<button type="button" class="kch-tip-skip kch-tip-all" data-i18n="tipSkipAll"></button>' : '',
        '</div>'
      ]);
      featureBubble.dataset.tip = tip.id;
      featureBubble.onclick = e => {
        e.stopPropagation();
        if (e.target.closest('.kch-tip-all')) {
          for (const item of pending) saveTip(item.id, 'dismissed');
          hideFeatureBubble();
          return;
        }
        if (e.target.closest('.kch-tip-skip')) {
          hideFeatureBubble(true);
          syncFeatureBubble();
          return;
        }
        const anchorId = featureBubble.dataset.anchor;
        const anchor = document.getElementById(anchorId)?.getBoundingClientRect();
        const box = anchor?.width ? anchor : featureBubble.getBoundingClientRect();
        const up = box.top > innerHeight / 2;
        const rect = { left: Math.max(8, box.right - 350), top: box.bottom + 6, bottom: box.top - 6 };
        saveTip(tip.id, 'opened');
        hideFeatureBubble();
        ctrlAnchorId = anchorId;
        fromSettingsRet = null;
        tip.open(rect, up);
      };
    }
    const el = featureBubble, host = getHost();
    el.dataset.anchor = button.id;
    if (el.parentElement !== host) host.appendChild(el);
    const left = r.left >= innerWidth - r.right;
    const room = (left ? r.left : innerWidth - r.right) - 22;
    el.style.maxWidth = Math.min(430, Math.max(0, room)) + 'px';
    el.dataset.side = left ? 'left' : 'right';
    const cy = r.top + r.height / 2;
    const top = Math.max(5, Math.min(innerHeight - el.offsetHeight - 5, cy - el.offsetHeight / 2));
    el.style.left = Math.round(left ? r.left - el.offsetWidth - 12 : r.right + 12) + 'px';
    el.style.top = Math.round(top) + 'px';
    el.style.setProperty('--tip-y', Math.max(10, Math.min(el.offsetHeight - 10, cy - top)) + 'px');
  }

  // Rehber açılmadan önce kurulum ile güncellemeyi ayır. Liste ve sayaç sekmeler arasında korunur.
  function prepareFeatureTips() {
    const current = scriptVersion();
    if (!current) return;
    try {
      const state = tipState();
      const last = state.version || GM_getValue(VER_KEY, '');
      if (state.version && !newerVer(current, state.version)) return;
      const previous = last && newerVer(last, '1.52.6') ? last : '1.52.6';
      const batch = [];
      for (const tip of FEATURE_TIPS) {
        if (!introSeen || newerVer(tip.version, current) || state[tip.id]) continue;
        if (state.batch?.includes(tip.id) || newerVer(tip.version, previous)) {
          batch.push(tip.id);
          if (newerVer(tip.version, previous)) delete state[tip.badge];
        }
      }
      GM_setValue(TIPS_KEY, { ...state, version: current, batch });
      GM_setValue(VER_KEY, current);
    } catch { /* Depolama kullanılamıyorsa tanıtım gösterme. */ }
  }

  function maybeShowIntro() {
    if (introSeen || introEl || document.visibilityState !== 'visible' || !onChatPage()) return;
    openIntro();
  }

  // =====================================================================
  // [24] Tam ekran sohbet ayarları
  // =====================================================================
  function closeFsSettings() {
    choosingColumn = false;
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

  // ---- Sütun temaları ve renk paleti ----
  function columnLabel(name) {
    if (name === 'kick') return 'Kick';
    return tr(name === 'custom' ? 'posCustom' : THEME_LABELS[name]);
  }

  function columnSwatch(name) {
    const dot = h('span', 'kch-swatch');
    if (isGradient(name)) dot.dataset.kchColumnArt = name;
    else dot.style.backgroundColor = COLUMN_COLORS[name] || column.custom;
    return dot;
  }

  function showColumnChoices(open) {
    if (open) saveTip('columnArt', 'opened');
    choosingColumn = open;
    renderFsSettings();
    fsSetEl.querySelector(open ? '.kch-column-choice[aria-pressed=true]' : '.kch-column-open')?.focus();
  }

  // Tonu gri tonlarında da koru. Böylece siyah veya beyazdan çıkarken seçilen ton kaybolmaz.
  function columnPalette(onColor) {
    const box = h('div', 'kch-palette');
    const plane = h('div', 'kch-color-plane');
    const cursor = h('i');
    const hue = h('input', 'kch-hue');
    hue.type = 'range';
    hue.min = '0';
    hue.max = '360';
    hue.step = 'any';
    hue.setAttribute('aria-label', 'H · ' + tr('columnTheme'));
    plane.tabIndex = 0;
    plane.setAttribute('aria-label', tr('posCustom') + ' · S ↔ V ↕');
    plane.appendChild(cursor);
    box.append(plane, hue);
    let angle = 0, sat = 0, val = 0;
    function draw() {
      plane.style.setProperty('--hue', String(angle));
      cursor.style.left = sat * 100 + '%';
      cursor.style.top = (1 - val) * 100 + '%';
    }
    function sync(hex) {
      const [r,g,b] = hex.slice(1).match(/../g).map(pair => parseInt(pair,16) / 255);
      val = Math.max(r,g,b);
      const delta = val - Math.min(r,g,b);
      sat = val ? delta / val : 0;
      if (delta) {
        const sector = val === r ? (g-b)/delta : val === g ? 2+(b-r)/delta : 4+(r-g)/delta;
        angle = (sector * 60 + 360) % 360;
      }
      hue.value = String(angle);
      draw();
    }
    function emit(commit) {
      draw();
      const hex = [5,3,1].map(offset => {
        const k = (offset + angle/60) % 6;
        const level = val * (1 - sat * Math.max(0, Math.min(k,4-k,1)));
        return Math.round(255 * level).toString(16).padStart(2,'0');
      }).join('');
      onColor('#' + hex.toUpperCase(), commit);
    }
    function point(e) {
      const r = plane.getBoundingClientRect();
      sat = clamp((e.clientX - r.left) / r.width, 0, 1);
      val = clamp(1 - (e.clientY - r.top) / r.height, 0, 1);
      emit(false);
    }
    plane.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      plane.setPointerCapture(e.pointerId);
      point(e);
    };
    plane.onpointermove = e => { if (plane.hasPointerCapture(e.pointerId)) point(e); };
    plane.onlostpointercapture = () => emit(true);
    plane.onkeydown = e => {
      const step = e.shiftKey ? .1 : .01;
      if (e.key === 'ArrowLeft') sat -= step;
      else if (e.key === 'ArrowRight') sat += step;
      else if (e.key === 'ArrowUp') val += step;
      else if (e.key === 'ArrowDown') val -= step;
      else return;
      e.preventDefault();
      e.stopPropagation();
      sat = clamp(sat,0,1);
      val = clamp(val,0,1);
      emit(true);
    };
    hue.oninput = () => { angle = hue.valueAsNumber; emit(false); };
    hue.onchange = () => emit(true);
    hue.onkeydown = e => { if (e.key.startsWith('Arrow')) e.stopPropagation(); };
    return { box, sync };
  }

  function renderColumnChoices(content) {
    const buttons = [];
    function markChoice() {
      buttons.forEach(button => {
        const active = button.dataset.choice === column.name;
        button.setAttribute('aria-pressed', String(active));
        button.lastElementChild.textContent = active ? '✓' : '';
      });
    }
    const grid = h('div', 'kch-column-grid');
    content.appendChild(grid);
    for (const name of Object.keys(COLUMN_COLORS)) {
      const button = h('button', 'kch-menu-btn kch-column-choice');
      button.type = 'button';
      button.dataset.choice = name;
      button.append(columnSwatch(name), h('span', '', columnLabel(name)), h('span', 'kch-mark'));
      button.onclick = () => {
        selectColumn({ ...column, name });
        if (name !== 'custom') return showColumnChoices(false);
        markChoice();
        hex.value = column.custom.toUpperCase();
        hex.removeAttribute('aria-invalid');
        done.disabled = false;
        togglePalette(true);
      };
      buttons.push(button);
      grid.appendChild(button);
    }
    markChoice();
    const edit = h('div', 'kch-color-edit');
    const picker = h('button', 'kch-color-chip');
    picker.type = 'button';
    picker.style.backgroundColor = column.custom;
    picker.setAttribute('aria-expanded', 'false');
    picker.setAttribute('aria-label', tr('posCustom'));
    const hex = h('input');
    hex.type = 'text';
    hex.value = column.custom.toUpperCase();
    hex.placeholder = '#RRGGBB';
    hex.setAttribute('aria-label', 'HEX #RRGGBB');
    hex.spellcheck = false;
    const done = h('button', 'kch-valbtn', '✓');
    done.type = 'button';
    done.title = tr('posCustom');
    const palette = columnPalette((value, commit) => {
      hex.value = value;
      updateColor(value, commit, true);
    });
    palette.box.hidden = true;
    function togglePalette(open) {
      palette.box.hidden = !open;
      picker.setAttribute('aria-expanded', String(open));
      if (open) palette.sync(column.custom);
      fsSetEl.querySelector('.kch-back').onclick = open ? () => togglePalette(false) : () => showColumnChoices(false);
      if (!open) picker.focus();
    }
    picker.onclick = () => togglePalette(palette.box.hidden);
    function updateColor(value, commit = true, fromPalette = false) {
      value = value.trim().toUpperCase();
      if (!value.startsWith('#')) value = '#' + value;
      done.disabled = !validHex(value);
      hex.setAttribute('aria-invalid', String(done.disabled));
      if (done.disabled) return;
      picker.style.backgroundColor = value;
      if (!fromPalette) palette.sync(value);
      const choice = { name: 'custom', custom: value };
      if (commit && (column.name !== 'custom' || column.custom !== value)) selectColumn(choice);
      else if (fsChat?.mode === 'column') paintColumn(fsChat.unit, choice);
      content.querySelector('[data-choice="custom"] .kch-swatch').style.backgroundColor = value;
      markChoice();
    }
    hex.oninput = () => updateColor(hex.value);
    hex.onkeydown = e => {
      e.stopPropagation();
      if (e.key === 'Enter') { e.preventDefault(); done.click(); }
      if (e.key === 'Escape') showColumnChoices(false);
    };
    done.onclick = () => { updateColor(hex.value); if (!done.disabled) showColumnChoices(false); };
    edit.append(picker, h('span', '', 'HEX'), hex, done);
    content.append(palette.box, edit);
  }

  // ---- Ayar satırları ve görünüm seçenekleri ----
  function renderFsSettings() {
    if (!fsSetEl) return;
    const popup = fsSet.mode === 'popup';
    // Baloncuk, pop-up modunu değiştirmeden sütun temalarını açabilir.
    fsSetEl.querySelector('.kch-title').textContent = tr(choosingColumn ? 'columnTheme' : popup ? 'fsPopup' : 'fsColumn');
    fsSetEl.querySelector('.kch-back').onclick = choosingColumn ? () => showColumnChoices(false) : backToMenu;
    const body = fsSetEl.querySelector('.kch-fsbody');
    body.textContent = '';
    const content = h('div', 'kch-menu');
    if (choosingColumn) {
      renderColumnChoices(content);
      body.appendChild(content);
      return;
    }
    if (fsChat) { // sadece tam ekranda: chat'i gizle / göster (en üst satır, iki modda da)
      const tg = h('button', 'kch-menu-btn');
      tg.type = 'button';
      tg.appendChild(h('span', '', tr(fsChatHidden ? 'fsChatShow' : 'popHide')));
      const ei = h('span', 'kch-mi-ico');
      ei.style.color = 'var(--kch-accent,#53fc18)';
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
    const themes = h('button', 'kch-menu-btn kch-column-open');
    themes.type = 'button';
    const value = h('span', 'kch-valbtn', columnLabel(column.name));
    value.prepend(columnSwatch(column.name));
    themes.append(h('span', '', tr('columnTheme')), value);
    addNewBadge(themes, 'columnArt');
    themes.onclick = () => showColumnChoices(true);
    content.appendChild(themes);
    content.appendChild(fsAutoRow());
    body.appendChild(content);
  }
  // Etiket + açık/kapalı anahtarı satırı
  function fsSwitchRow(label, on, onToggle) {
    const row = h('div', 'kch-fsrow');
    row.appendChild(h('span', '', label));
    const sw = h('button', 'kch-switch');
    sw.type = 'button';
    sw.setAttribute('role', 'switch');
    sw.innerHTML = '<i class="kch-knob"></i><b></b>';
    syncSwitch(sw, on);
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

  // Sütun animasyonunda düğmenin sağ kenarını izle, panelin dikey konumunu koru.
  function alignColumnSettings() {
    if (!fsSetEl || fsChat?.mode !== 'column' || ctrlAnchorId !== PLAYER_BTN_ID) return;
    const rect = document.getElementById(ctrlAnchorId)?.getBoundingClientRect();
    if (!rect?.width) return;
    const width = fsSetEl.offsetWidth;
    const left = Math.max(8, Math.min(rect.right - width, innerWidth - width - 8));
    fsSetEl.style.left = Math.round(left) + 'px';
  }

  function openFsSettings(rect, up) {
    closeFsSettings();
    fsSetEl = createWindow('kch-fsset', [
      '<div class="kch-head"><button class="kch-x kch-back" data-i18n-title="back">', ICON.back, '</button>',
      '<span class="kch-title kch-plain"></span>',
      '<button class="kch-x kch-close" data-i18n-title="close">', ICON.close, '</button></div>',
      '<div class="kch-fsbody" style="display:flex;flex-direction:column;min-height:0;overflow-y:auto"></div>',
    ], 'kch-anim-' + (up ? 'up' : 'down'));
    fsSetEl.querySelector('.kch-close').onclick = closeFsSettings;
    placeBeside(fsSetEl, rect, up, 300);
    renderFsSettings();
    alignColumnSettings();
    document.addEventListener('pointerdown', onFsSetOutsidePointer, true);
  }

  // =====================================================================
  // [25] Kick kullanıcı kartı
  // =====================================================================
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
  // [26] Kontrol paneli ve araç çubukları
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
      if (u.color) nm.classList.add('kch-nick-color');
      nm.style.color = u.color || 'var(--kch-text,#efeff1)';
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
  function refreshLiveModeRow() {
    if (!ctrlEl) return;
    const row = ctrlEl.querySelector('.kch-live-mode');
    setLabel(row.querySelector('.kch-valbtn'), tr(LIVE_LABELS[liveMode]));
    row.title = liveMode === 'hover' ? tr('liveHover') + ' (' + LIVE_DELAY_MS + ' ms)' : '';
  }

  function refreshControlWindow() {
    if (!ctrlEl) return;
    paintHealth();
    const off = isDisabled();
    const sw = ctrlEl.querySelector('.kch-switch');
    syncSwitch(sw, !off);
    sw.title = tr(off ? 'clickEnable' : 'clickDisable');
    const all = recordsEveryone(channelSlug());
    const swAll = ctrlEl.querySelector('.kch-sw-all');
    syncSwitch(swAll, all);
    swAll.title = tr(all ? 'clickDisable' : 'clickEnable');
    refreshLiveModeRow();
    refreshTransPane();
    ctrlEl.querySelectorAll('.kch-segbtn[data-fsmode]').forEach((b) => b.classList.toggle('kch-on', b.dataset.fsmode === fsSet.mode));
    setLabel(ctrlEl.querySelector('.kch-fslabel'), tr(fsSet.mode === 'popup' ? 'fsPopSettings' : 'fsColSettings'));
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
    if (!r.width || !r.height) return;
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
    refreshLiveTools();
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
    if (anchor.id === PLAYER_BTN_ID) rememberPlayerButton(anchor);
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
      '<div class="ka-health" role="status"><i class="ka-light"></i><span></span></div>',
      '<div class="kch-trow"><span data-i18n="onThisChannel"></span>',
      '<button type="button" class="kch-switch" role="switch" aria-checked="true"><i class="kch-knob"></i><b></b></button></div>',
      '<div class="kch-trow"><span data-i18n="recordAll"></span>',
      '<button type="button" class="kch-switch kch-sw-all" role="switch" aria-checked="false"><i class="kch-knob"></i><b></b></button></div>',
      '<button type="button" class="kch-menu-btn ka-open-search"><span data-i18n="arSearch"></span><span class="kch-mi-ico">', ICON.search, '</span></button>',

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
      '<div class="kch-trow tx-main"><span data-i18n="transOn"></span>',
      '<button type="button" class="kch-switch kch-sw-trans" role="switch" aria-checked="false"><i class="kch-knob"></i><b></b></button></div>',
      '<div class="tx-grid"><div class="kch-tselwrap"><div class="tx-label"><span class="tx-flag"></span><span data-i18n="transTarget"></span><span class="kch-q" tabindex="0">?<span class="kch-qtip kch-qt-custom"></span></span></div>',
      '<select class="tx-target" data-i18n-title="transTarget"></select></div>',
      '<div class="kch-engwrap"><div class="tx-label"><span data-i18n="transEngine"></span><span class="kch-q" tabindex="0">?<span class="kch-qtip kch-qt-eng"></span></span></div>',
      '<select class="tx-engine" data-i18n-title="transEngine"><option value="google">Google</option><option value="deepl">DeepL</option></select></div></div>',
      '<input class="kch-transin kch-deeplkey" type="password" data-i18n-ph="transKeyPh" autocomplete="off" spellcheck="false" style="display:none">',
      '<div class="kch-seglabel kch-engstat"></div>',
      '<label class="tx-reply"><input type="checkbox"><span data-i18n="txReply"></span></label>',
      '<details class="tx-fold"><summary><span data-i18n="txExcept"></span><b class="tx-count"></b></summary>',
      '<div class="tx-small" data-i18n="txNote"></div><div class="tx-langs"></div></details>',
      '<details class="tx-fold tx-words"><summary><span data-i18n="transSkip"></span><b class="tx-word-count"></b></summary>',
      '<input class="kch-transin" data-i18n-ph="transSkipPh" autocomplete="off" spellcheck="false" maxlength="500">',
      '<div class="tx-small" data-i18n="transSkipTip"></div></details>',
      '<button type="button" class="kch-menu-btn tx-compose"><span data-i18n="txDraft"></span>',txGlyph,'</button>',
      '<div class="tx-small" data-i18n="transNote"></div>',
      '</div>',
    ]);
    const modeRow = fsValueRow(tr('liveButtons'), tr(LIVE_LABELS[liveMode]), () => {
      const next = (LIVE_MODES.indexOf(liveMode) + 1) % LIVE_MODES.length;
      setLiveMode(LIVE_MODES[next]);
    });
    modeRow.classList.add('kch-live-mode');
    modeRow.firstElementChild.dataset.i18n = 'liveButtons';
    modeRow.tabIndex = 0;
    modeRow.onkeydown = e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) modeRow.click();
    };
    ctrlEl.querySelector('.kch-sw-all').closest('.kch-trow').after(modeRow);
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
      if (introEl) return; // Tur, paneli ve vurguyu aynı ölçümde yerleştirir.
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
    const targetSelect = ctrlEl.querySelector('.tx-target');
    targetSelect.add(new Option(tr('txPanel'),''));
    const exclude = ctrlEl.querySelector('.tx-langs');
    const bases = new Set();
    for (const [code,name] of Object.entries(TRANS_LANGS)) {
      targetSelect.add(new Option(name,code));
      const base = txBase(code);
      if (bases.has(base)) continue;
      bases.add(base);
      const label = h('label',''), check = h('input','');
      check.type = 'checkbox'; check.value = base;
      label.append(check,flagEl(code,15,10),base==='zh' ? '中文' : name);
      exclude.appendChild(label);
    }
    exclude.onchange = ()=>saveTransCfg({excluded:Array.from(exclude.querySelectorAll('input:checked'),el=>el.value)});
    targetSelect.onchange = ()=>saveTransCfg({custom:!!targetSelect.value,lang:targetSelect.value || transCfg.lang});
    ctrlEl.querySelector('.tx-engine').onchange = e=>saveTransCfg({engine:e.target.value});
    ctrlEl.querySelector('.tx-reply input').onchange = e=>saveTransCfg({replies:e.target.checked});
    ctrlEl.querySelector('.tx-compose').onclick = ()=>{ closeControlWindow(); openDraft(); };
    ctrlEl.querySelectorAll('.tx-fold').forEach(el=>el.ontoggle=()=>{
      if (el.open) el.closest('.kch-tabpane')?.querySelectorAll('.tx-fold').forEach(other=>{ if (other!==el) other.open=false; });
    });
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
    ctrlEl.querySelector('.ka-open-search').onclick = openFromCtrl(() => openArchive(false));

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
    hideFeatureBubble(true);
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
    const holder = h('span','ka-nav');
    holder.append(img,h('i','ka-light'));
    btn.appendChild(holder);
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
    return btn;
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
    const mode = inPlayerLayout();
    if (mode !== playerMode) { playerMode = mode; closeControlWindow(); }
    closeStaleControlWindow();
    const ref = document.querySelector('[data-testid="video-player-pip"]');
    const group = ref && ref.parentElement;
    if (!mode || !group || !onChatPage()) {
      const btn = document.getElementById(PLAYER_BTN_ID);
      if (btn) btn.remove();
      return;
    }
    const button = mountButton(PLAYER_BTN_ID, group, true);
    if (!introEl) rememberPlayerButton(button);
    updateNavBtn();
  }

  // =====================================================================
  // [27] Kullanıcı tıklamaları ve kartlar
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
    if (e.target.closest?.('.kch-live-arrow, .kch-live-tools')) return;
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

  // =====================================================================
  // [28] Arşiv, arama ve istatistikler
  // =====================================================================
  // Arşiv taramaları yalnızca kullanıcı istediğinde çalışır. Kapalı kanalları
  // load() ile önbelleğe almaz, dinleyici kurmaz ve eski kayıtları değiştirmez.
  const archiveErrors = new Set(), captureErrors = new Set();
  const BACKUP_DATE_KEY = 'kch_backup_date';
  let archiveWin = null, aroundWin = null, archiveJob = 0;
  const archiveStamp = ts => ts ? fmtDate(ts) + ' ' + fmtTime(ts) : '—';
  const archiveNum = n => n.toLocaleString(LOCALES[lang]);
  const archivePause = () => new Promise(resolve => setTimeout(resolve, 0));
  const archiveFold = s => String(s || '').toLowerCase().replace(/i\u0307/g, 'i');
  const archiveIcon = svgIcon('<path d="M4 5h16M4 12h16M4 19h16"/><circle cx="12" cy="12" r="3" fill="currentColor"/>', 15, 'currentColor', 2);
  function paintHealth() {
    const slug = channelSlug();
    const key = archiveErrors.has(slug) || captureErrors.has(slug) ? 'arFail' : isDisabled() ? 'arOff' :
      !leader || hbSlug !== slug ? 'arOther' : !recordsEveryone(slug) && !selfNames.length ? 'arWait' : 'arActive';
    const color = ({ arFail:'#ff605f', arActive:'#53fc18', arOther:'#f4bc42', arWait:'#f4bc42', arOff:'#96969f' })[key];
    const parts = [tr(key)];
    if (key === 'arActive' || key === 'arOther') parts.push(tr(recordsEveryone(slug) ? 'recordAll' : 'arSelf'));
    if (dirtySlugs.has(slug) && key !== 'arFail') parts.push(tr('arPending'));
    const label = parts.join(' · ');
    for (const id of [NAV_BTN_ID, PLAYER_BTN_ID]) {
      const b = document.getElementById(id);
      const dot = b && b.querySelector('.ka-light');
      if (!dot) continue;
      dot.style.setProperty('--ka-color', color);
      b.title = CREDIT + ' · ' + label;
    }
    const box = ctrlEl && ctrlEl.querySelector('.ka-health');
    if (box) {
      box.style.setProperty('--ka-color', color);
      if (box.lastElementChild.textContent !== label) box.lastElementChild.textContent = label;
    }
  }

  function archiveChannels() {
    const set = new Set(dirtySlugs);
    for (const key of GM_listValues()) if (key.startsWith(STORAGE_PREFIX)) set.add(key.slice(STORAGE_PREFIX.length));
    return [...set].filter(Boolean).sort((a,b) => a.localeCompare(b));
  }
  function archiveRead(slug) {
    const d = dirtySlugs.has(slug) && cache[slug] ? cache[slug] : GM_getValue(storageKey(slug), null);
    if (!d && cache[slug]?.users) return cache[slug];
    if (!d || !d.users) throw new Error('Channel unavailable');
    return d;
  }
  function closeAround() {
    if (aroundWin && chainCtx?.source === aroundWin) closeChain(true);
    if (aroundWin) aroundWin.remove();
    aroundWin = null;
  }
  function closeArchive() {
    archiveJob++;
    closeAround();
    if (archiveWin && chainCtx?.source === archiveWin) closeChain(true);
    if (archiveWin) archiveWin.remove();
    archiveWin = null;
  }
  function archiveShell(id, title, close) {
    const win = createWindow(id, [
      '<div class="kch-head"><span class="kch-title"></span><button type="button" class="kch-x kch-close" data-i18n-title="close">',
      ICON.close, '</button></div>']);
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-label', title);
    win.querySelector('.kch-title').textContent = title;
    win.querySelector('.kch-close').onclick = close;
    win.addEventListener('keydown', e => e.stopPropagation());
    win.addEventListener('keyup', e => e.stopPropagation());
    return win;
  }
  function contextButton(slug, key, m, name) {
    const b = h('button','ka-context');
    b.type = 'button';
    b.title = tr('arContext');
    b.setAttribute('aria-label', b.title);
    b.innerHTML = archiveIcon;
    b.onclick = e => { e.stopPropagation(); openAround(slug, key, m, name); };
    return b;
  }
  function withContext(row, slug, key, m, name) {
    row.classList.add('ka-has');
    row.appendChild(contextButton(slug,key,m,name));
    row.addEventListener('contextmenu', e => {
      if (hasTextSelection() || e.target.closest('a,button,img')) return;
      e.preventDefault(); e.stopPropagation();
      openAround(slug,key,m,name);
    });
  }
  // Arama sonuçları ve favoriler kopya diziler içerebilir. Zincir için
  // o kanaldaki asıl kaydı bul. Geçmişte yoksa yalnızca önizlemeyi kullan.
  function archiveReply(row, item, actions) {
    const { slug, key, name, m, color } = item;
    row.classList.add('kch-clickable');
    row.title = tr('showChain');
    row.onclick = e => {
      if (hasTextSelection() || e.target.closest('a,button')) return;
      const source = actions ? archiveWin : aroundWin;
      if (!source || !source.contains(row)) return;
      if (chainCtx?.row === row) { closeChain(); return; }
      let snapshot;
      try { snapshot = archiveRead(slug); }
      catch (err) { snapshot = { users:{}, emotes:{} }; }
      const u = getUser(snapshot,key);
      const entry = u?.msgs.find(x => x[0] === m[0] && x[1] === m[1] && (x[2] || '') === (m[2] || '')) || m;
      const sender = u || { name, color, msgs:[] };
      toggleChain(slug,key,entry,false,{ source,row,snapshot,sender });
    };
  }

  function archiveRow(item, q, emotes, actions) {
    const { slug, key, m, name } = item;
    const row = h('div','ka-hit');
    const line = h('div','ka-line');
    const nick = h('strong','',name);
    if (item.color) nick.classList.add('kch-nick-color');
    nick.style.color = item.color || 'var(--kch-secondary,#b0b0ba)';
    line.append(nick, h('span','ka-muted',(actions ? '#' + slug + ' · ' : '') + archiveStamp(m[0])));
    const end = h('span','ka-end');
    if (actions) {
      const b = contextButton(slug,key,m,name);
      b.className = 'ka-inline';
      end.appendChild(b);
    }
    txHistory(row,m[1],m[2],end);
    const copy = copyBtn(m[1]);
    copy.className = 'ka-inline';
    end.appendChild(copy);
    line.appendChild(end);
    row.appendChild(line);
    if (m[2]) archiveReply(row,item,actions);
    if (m[2]) row.appendChild(replyPreview(m[2], emotes));
    const text = h('div','');
    appendWithHighlight(text,m[1],q,emotes);
    row.appendChild(text);
    return row;
  }

  // ---- Mesajın çevresindeki sohbet ----
  function openAround(slug, key, m, name) {
    if (chainCtx?.source) closeChain(true);
    closeAround();
    const win = aroundWin = archiveShell('kch-around', tr('arContext') + ' · #' + slug, closeAround);
    const list = h('div','ka-scroll');
    win.append(h('div','ka-caption',tr('arNotice')),list);
    let data;
    try { data = archiveRead(slug); } catch (e) { list.textContent = tr('arRead'); return; }
    const before = [], after = [];
    const center = { slug, key, name, m, color:getUser(data,key)?.color };
    // Her kullanıcı için zaman sıralı listede ikili arama yap, sadece yakın kayıtları tut.
    const order = (a,b) => a.m[0] - b.m[0] || a.key.localeCompare(b.key) || a.m[1].localeCompare(b.m[1]);
    for (const k of Object.keys(data.users)) {
      const u = data.users[k], rows = u.msgs;
      let lo = 0, hi = rows.length;
      while (lo < hi) {
        const mid = (lo+hi) >>> 1;
        if (rows[mid][0] < m[0]) lo = mid+1; else hi = mid;
      }
      for (let i = Math.max(0,lo-10); i < Math.min(rows.length,lo+11); i++) {
        const other = { slug, key:k, name:u.name, color:u.color, m:rows[i] };
        const diff = order(other,center);
        if (diff) (diff < 0 ? before : after).push(other);
      }
      if (before.length > 100) { before.sort(order); before.splice(0,before.length-10); }
      if (after.length > 100) { after.sort(order); after.length = 10; }
    }
    const entries = [...before.sort(order).slice(-10),center,...after.sort(order).slice(0,10)];
    for (const item of entries) {
      const row = archiveRow(item,'',data.emotes || {},false);
      if (item === center) row.classList.add('ka-selected');
      list.appendChild(row);
    }
    const focus = list.querySelector('.ka-selected');
    list.scrollTop = focus.getBoundingClientRect().top - list.getBoundingClientRect().top - (list.clientHeight-focus.offsetHeight)/2;
  }

  // Her sayfada yalnızca en yeni 50 eşleşmeyi tut. Eşit zamanlarda kararlı sıralama.
  const archiveCompare = (a,b) => b.m[0]-a.m[0] || a.slug.localeCompare(b.slug) || a.key.localeCompare(b.key) || b.i-a.i;
  function channelPicker(win, form, slugs) {
    const trigger = h('button','ka-picker');
    trigger.type = 'button';
    trigger.value = '';
    trigger.title = tr('arFindChannel');
    const title = h('span','',tr('arAll'));
    trigger.appendChild(title);
    trigger.setAttribute('aria-haspopup','listbox');
    trigger.setAttribute('aria-expanded','false');
    const box = h('div','ka-options');
    const native = typeof box.showPopover === 'function';
    if (native) box.setAttribute('popover','manual');
    box.hidden = true;
    const field = h('input','');
    field.type = 'search';
    field.placeholder = tr('arFindChannel');
    field.setAttribute('aria-label',field.placeholder);
    field.autocomplete = 'off';
    field.spellcheck = false;
    field.setAttribute('role','combobox');
    field.setAttribute('aria-autocomplete','list');
    field.setAttribute('aria-expanded','true');
    const list = h('div','ka-choices');
    list.id = 'kch-channel-options';
    list.setAttribute('role','listbox');
    field.setAttribute('aria-controls',list.id);
    trigger.setAttribute('aria-controls',list.id);
    box.append(field,list);
    win.appendChild(box);
    let choices = [], cursor = -1, frame = 0;
    function mark(i) {
      const prev = list.children[cursor];
      if (prev) prev.classList.remove('ka-cursor');
      cursor = i;
      const node = list.children[i];
      if (!node || !choices.length) { field.removeAttribute('aria-activedescendant'); return; }
      node.classList.add('ka-cursor');
      field.setAttribute('aria-activedescendant',node.id);
      const b = node.getBoundingClientRect(), r = list.getBoundingClientRect();
      if (b.top < r.top) list.scrollTop += b.top-r.top;
      else if (b.bottom > r.bottom) list.scrollTop += b.bottom-r.bottom;
    }
    function hide(focus) {
      if (box.hidden) return;
      cancelAnimationFrame(frame);
      if (native && box.matches(':popover-open')) box.hidePopover();
      box.hidden = true;
      trigger.setAttribute('aria-expanded','false');
      if (focus) trigger.focus({preventScroll:true});
    }
    function pick(slug) {
      trigger.value = slug;
      title.textContent = slug ? '#'+slug : tr('arAll');
      hide(true);
    }
    function fill() {
      const q = archiveFold(field.value.trim().replace(/^#/,''));
      choices = q ? slugs.filter(s=>archiveFold(s).includes(q)) : ['',...slugs];
      if (q) choices.sort((a,b)=>Number(archiveFold(b).startsWith(q))-Number(archiveFold(a).startsWith(q)));
      const frag = document.createDocumentFragment();
      choices.forEach((slug,i)=>{
        const node = h('div','',slug ? '#'+slug : tr('arAll'));
        node.id = 'ka-option-'+i;
        node.setAttribute('role','option');
        node.setAttribute('aria-selected',String(slug===trigger.value));
        node.onclick = () => pick(slug);
        frag.appendChild(node);
      });
      if (!choices.length) frag.appendChild(h('div','ka-caption',tr('noMatch')));
      list.replaceChildren(frag);
      list.scrollTop = 0;
      cursor = -1;
      mark(!choices.length ? -1 : q ? 0 : Math.max(0,choices.indexOf(trigger.value)));
    }
    function place() {
      if (!box.isConnected || box.hidden) return;
      const r = trigger.getBoundingClientRect();
      const w = win.getBoundingClientRect();
      const room = innerHeight-r.bottom-12;
      const up = room < 185 && r.top > room;
      const space = up ? r.top-12 : room;
      const width = Math.min(innerWidth-16,Math.max(190,r.width));
      box.style.width = width+'px';
      box.style.left = (Math.max(8,Math.min(r.left,innerWidth-width-8))-(native?0:w.left))+'px';
      list.style.maxHeight = Math.max(42,Math.min(260,space-57))+'px';
      box.style.top = ((up ? r.top-4-box.offsetHeight : r.bottom+4)-(native?0:w.top))+'px';
      frame = requestAnimationFrame(place);
    }
    function show(seed='') {
      if (!box.hidden) return;
      box.hidden = false;
      if (native) box.showPopover();
      trigger.setAttribute('aria-expanded','true');
      field.value = seed;
      place();
      fill();
      field.focus({preventScroll:true});
    }
    trigger.onclick = () => box.hidden ? show() : hide(true);
    trigger.onkeydown = e => {
      if (['ArrowDown','ArrowUp'].includes(e.key)) { e.preventDefault(); show(); }
      else if (e.key.length===1 && e.key!==' ' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); show(e.key); }
    };
    field.oninput = fill;
    field.onkeydown = e => {
      if (e.key==='Tab') { hide(true); return; }
      if (e.key==='Enter') { e.preventDefault(); if (cursor>=0) pick(choices[cursor]); return; }
      if (e.key==='ArrowDown' || e.key==='ArrowUp') {
        e.preventDefault();
        if (choices.length) mark(Math.max(0,Math.min(choices.length-1,cursor+(e.key==='ArrowDown'?1:-1))));
      }
    };
    win.addEventListener('pointerdown',e=>{ if (!trigger.contains(e.target) && !box.contains(e.target)) hide(false); },true);
    win.addEventListener('focusin',e=>{ if (!trigger.contains(e.target) && !box.contains(e.target)) hide(false); });
    form.addEventListener('submit',()=>hide(false));
    win.hideChannelPicker = () => { if (box.hidden) return false; hide(true); return true; };
    return trigger;
  }

  // ---- Arşiv araması ----
  function openArchive(stats) {
    closeArchive();
    const win = archiveWin = archiveShell('kch-archive', tr(stats ? 'arStats' : 'arSearch'), closeArchive);
    const status = h('div','ka-caption');
    status.setAttribute('role','status');
    const list = h('div','ka-scroll');
    win.append(status,list);
    let slugs;
    try { slugs = archiveChannels(); } catch (e) { status.textContent = tr('arRead'); return; }
    if (stats) { archiveStats(slugs,status,list,archiveJob); return; }
    const form = h('form','ka-form');
    form.autocomplete = 'off';
    const input = (type,label) => {
      const el = h('input','');
      el.type = type; el.setAttribute('aria-label',tr(label)); el.placeholder = tr(label);
      return el;
    };
    const text = input('search','searchMsgs'), nick = input('text','arNick');
    text.className = 'ka-wide';
    const channels = channelPicker(win,form,slugs);



    form.append(text,channels,nick);
    function field(type,label) {
      const el = input(type,label), wrap = h('label','');
      if (type === 'date') wrap.append(tr(label),el); else wrap.append(el,tr(label));
      form.appendChild(wrap);
      return el;
    }
    const start = field('date','arFrom'), end = field('date','arTo');
    const replies = field('checkbox','arReplies'), fav = field('checkbox','arFav');
    const go = h('button','ka-wide ka-submit',tr('arGo'));
    go.type = 'submit'; form.appendChild(go);
    win.insertBefore(form,status);
    text.focus();
    form.onsubmit = e => {
      e.preventDefault();
      if (chainCtx?.source === win) closeChain(true);
      const job = ++archiveJob;
      list.replaceChildren(); list.scrollTop = 0;
      if (start.value && end.value && start.value > end.value) { status.textContent = tr('arDates'); return; }
      const from = start.value ? +new Date(start.value+'T00:00:00') : 0;
      const until = end.value ? new Date(end.value+'T00:00:00') : null;
      if (until) until.setDate(until.getDate()+1);
      const cfg = { q:archiveFold(text.value.trim()), nick:archiveFold(nick.value.trim().replace(/^@/,'')),
        from, to:until ? +until : Infinity, replies:replies.checked, fav:fav.checked,
        slugs:channels.value ? [channels.value] : slugs, job, status, list };
      searchArchive(cfg,null,0);
    };
  }

  async function searchArchive(cfg, cursor, shown) {
    const { job, list, status, slugs, q } = cfg;
    let hits = [], total = 0, errors = 0, scanned = 0;
    const keep = () => { hits.sort(archiveCompare); hits.length = Math.min(hits.length,50); };
    function visit(slug,key,name,m,i,color) {
      if (m[0] < cfg.from || m[0] >= cfg.to || (cfg.replies && !m[2])) return;
      if (q && !archiveFold(m[1]).includes(q)) return;
      const hit = { slug, key, name, m, i, color };
      if (cursor && archiveCompare(hit,cursor) <= 0) return;
      total++;
      hits.push(hit);
      if (hits.length >= 250) keep();
    }
    for (const slug of slugs) {
      status.textContent = tr('arLoading') + ' ' + (++scanned) + '/' + slugs.length;
      await archivePause();
      if (job !== archiveJob) return;
      try {
        const data = archiveRead(slug);
        let steps = 0;
        if (cfg.fav) {
          const favs = data.favs || [];
          for (let i = 0; i < favs.length; i++) {
            const f = favs[i], name = f.n || f.k;
            if (archiveFold(name).includes(cfg.nick)) visit(slug,f.k,name,[f.ts,f.t,f.r],i,getUser(data,f.k)?.color);
            if (++steps % 6000 === 0) { await archivePause(); if (job !== archiveJob) return; }
          }
        } else {
          for (const key of Object.keys(data.users)) {
            const u = data.users[key];
            if (cfg.nick && !archiveFold(u.name).includes(cfg.nick)) continue;
            const rows = u.msgs;
            for (let i=rows.length-1; i>=0; i--) {
              if (rows[i][0] < cfg.from) break;
              visit(slug,key,u.name,rows[i],i,u.color);
              if (++steps % 6000 === 0) { await archivePause(); if (job !== archiveJob) return; }
            }
          }
        }
      } catch (e) { errors++; }
    }
    if (job !== archiveJob) return;
    keep();
    status.textContent = (total + shown ? archiveNum(shown + hits.length) + ' / ' + msgCount(shown+total) : tr('noMatch')) +
      (errors ? ' · ' + tr('arRead') + ' ' + errors : '');
    const frag = document.createDocumentFragment();
    hits.forEach(hit => frag.appendChild(archiveRow(hit,q,cache[hit.slug]?.emotes || {},true)));
    list.appendChild(frag);
    if (total > hits.length) {
      const more = h('button','kch-menu-btn',tr('arMore'));
      more.onclick = () => { more.remove(); searchArchive(cfg,hits[hits.length-1],shown+hits.length); };
      list.appendChild(more);
    }
  }

  // ---- Depolama istatistikleri ----
  function archiveSize(n) {
    const unit = n >= 1048576 ? 2 : n >= 1024 ? 1 : 0;
    return (n/Math.pow(1024,unit)).toLocaleString(LOCALES[lang],{maximumFractionDigits:1}) + [' B',' KiB',' MiB'][unit];
  }

  async function archiveStats(slugs,status,list,job) {
    let total = 0, favs = 0, size = 0, oldest = Infinity, saved = 0, backup = 0, errors = 0;
    const details = [];
    try { backup = GM_getValue(BACKUP_DATE_KEY,0); } catch (e) {}
    for (const slug of slugs) {
      status.textContent = tr('arLoading') + ' ' + (details.length+errors+1) + '/' + slugs.length;
      await archivePause();
      if (job !== archiveJob) return;
      try {
        const data = archiveRead(slug);
        let count = 0, first = Infinity;
        for (const u of Object.values(data.users)) {
          count += u.msgs.length;
          if (u.msgs.length) first = Math.min(first,u.msgs[0][0]);
        }
        const bytes = new Blob([JSON.stringify(data)]).size;
        const stars = (data.favs || []).length;
        total += count; favs += stars; size += bytes;
        oldest = Math.min(oldest,first); saved = Math.max(saved,data.kchSavedAt || 0);
        details.push({ slug,count,stars,bytes,first,saved:data.kchSavedAt });
      } catch (e) { errors++; }
    }
    if (job !== archiveJob) return;
    status.textContent = tr('arChannel') + ' · ' + archiveNum(details.length) + (errors ? ' · ' + tr('arRead') + ' ' + errors : '');
    const blocks = h('div','ka-kpis');
    for (const [label,v] of [['arMessages',archiveNum(total)],['favTitle',archiveNum(favs)],['arSize',archiveSize(size)],
      ['arOld',archiveStamp(Number.isFinite(oldest) ? oldest : 0)],['arSaved',archiveStamp(saved)],['arBackup',archiveStamp(backup)]]) {
      const block = h('div','');
      block.append(h('div','ka-muted',tr(label)), h('strong','',v));
      blocks.appendChild(block);
    }
    const table = h('table','ka-stats');
    function add(cols,tag) {
      const row = h('tr','');
      cols.forEach(col=>row.appendChild(h(tag,'',col)));
      table.appendChild(row);
      return row;
    }
    add(['arChannel','arMessages','favTitle','arSize'].map(k=>tr(k)),'th');
    details.sort((a,b)=>b.bytes-a.bytes).forEach(item=>{
      const row = add(['#'+item.slug,archiveNum(item.count),archiveNum(item.stars),archiveSize(item.bytes)],'td');
      row.title = tr('arOld')+' · '+archiveStamp(Number.isFinite(item.first) ? item.first : 0)+' / '+tr('arSaved')+' · '+archiveStamp(item.saved);
    });
    list.append(blocks,table);
  }

  // =====================================================================
  // [29] Arayüz olayları
  // =====================================================================
  function bindUiEvents() {
    document.addEventListener('pointerdown', e => {
      if (chainEl && chainEl.contains(e.target)) return;
      if (aroundWin && !aroundWin.contains(e.target)) closeAround();
      if (archiveWin && !archiveWin.contains(e.target) && !aroundWin) closeArchive();
    }, true);
    bindLiveTools();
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
      if (draftWin) { closeDraft(); return; }
      if (archiveWin?.hideChannelPicker?.()) { e.preventDefault(); return; }
      if (chainCtx?.source) { closeChain(); return; }
      if (aroundWin) { closeAround(); return; }
      if (archiveWin) { closeArchive(); return; }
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
  // [30] Hata ayıklama ve yedekleme
  // =====================================================================
  const UPDATE_URL = 'https://raw.githubusercontent.com/KagaanB/KickChatFeatures/main/KickChatFeatures.user.js';
  const scriptVersion = () => (typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) || '';

  function downloadDebug() {
    downloadFile('kick-chat-debug.json', JSON.stringify(debugSnapshot(), null, 2), 'application/json');
  }

  function debugSnapshot() {
    const c = freshCtx(), slug = channelSlug();
    const owner = readMap(LEADER_KEY)[slug];
    const memory = cache[slug];
    let stored = null, readError = null;
    try { stored = GM_getValue(storageKey(slug), { users: {} }); }
    catch (e) { readError = e.name; }
    const nodes = Array.from(document.querySelectorAll(ROW_SEL));
    const counts = new Map();
    const rows = nodes.map(r => {
      const p = parsedRows.get(r);
      let m;
      try { m = parseRow(r, true); }
      catch (e) { return { dataIndex: r.dataset.index, hata: e.name }; }
      if (!m) return { dataIndex: r.dataset.index, okunamadi: true };
      const key = ukey(m.name);
      const sig = liveSig(m);
      counts.set(sig, (counts.get(sig) || 0) + 1);
      const ref = [c.t, m.text, m.reply, m.timeLabel];
      const matches = data => {
        if (!data?.users) return null;
        const u = getUser(data, key);
        return u ? recentMatches(u.msgs, ref) : 0;
      };
      return {
        dataIndex: r.dataset.index, nick: m.name, saat: m.timeLabel,
        metin: m.text.slice(0, 60), yanit: m.reply.slice(0, 60),
        taze: p && p.msg && liveSig(p.msg) === sig ? isFresh(labelMinutes(m.timeLabel), c, p.seenAt) : null,
        kayitKapsaminda: !isDisabled() && (recordsEveryone(slug) || isSelf(key)),
        bellekte: matches(memory), depoda: matches(stored), sig
      };
    });
    const recent = rows.slice(-50).map(({ sig, ...row }) => {
      if (sig) {
        row.ekranda = counts.get(sig);
        row.olasiTekrar = row.depoda > row.ekranda || row.bellekte > row.ekranda;
      }
      return row;
    });
    return {
      surum: scriptVersion(), imza: KB_TAG, yol: location.pathname,
      simdi: new Date().toISOString(), sayfaAcilisi: new Date(loadStart).toISOString(),
      saatDilimiDakika: -new Date().getTimezoneOffset(),
      ekrandakiSatir: nodes.length, kayitliAnahtar: recorded.size,
      lider: leader, sekmeId: tabId, gorunurluk: document.visibilityState,
      liderSekme: owner?.id || null, liderSinyalYasiMs: owner ? c.t - owner.ts : null,
      sonDevralma: leaderSince ? new Date(leaderSince).toISOString() : null,
      kanal: slug, kayitKapali: isDisabled(), herkesiKaydet: recordsEveryone(slug),
      bekleyenIslem: pending.get(slug)?.length || 0, kayitBekliyor: dirtySlugs.has(slug),
      yazmaHatalari: saveFails, okumaHatasi: readError, kendiHesaplar: selfNames,
      sonSatirlar: recent, gunluk: dbgLog
    };
  }

  // ---- Yedekle / yedekten yükle (ad değişikliği ya da başka bilgisayara taşıma için) ----
  const BACKUP_SKIP = [BACKUP_DATE_KEY, LEADER_KEY, INTRO_KEY, VER_KEY, TIPS_KEY, 'kch_transkey']; // geçici / kullanıcıya özel işaretler yedeklenmez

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
    try { GM_setValue(BACKUP_DATE_KEY, Date.now()); } catch (e) {}
    alert(tr('backupDone', { n }));
  }

  // Sürüm 1'in eski, isteğe bağlı alanları eksik kayıtlarını da kabul et.
  function validBackupItem(key, data) {
    const obj = v => !!v && typeof v === 'object' && !Array.isArray(v);
    const str = v => typeof v === 'string';
    const opt = v => v == null || str(v);
    if (key.startsWith(STORAGE_PREFIX)) {
      return key.length > STORAGE_PREFIX.length && obj(data) && obj(data.users) &&
        Object.values(data.users).every(u => obj(u) && str(u.name) && opt(u.color) &&
          Array.isArray(u.msgs) && u.msgs.every(m => Array.isArray(m) &&
            Number.isFinite(m[0]) && str(m[1]) && opt(m[2]) && opt(m[3]))) &&
        (data.emotes == null || (obj(data.emotes) && Object.values(data.emotes).every(str))) &&
        (data.favs == null || (Array.isArray(data.favs) && data.favs.every(f =>
          obj(f) && str(f.k) && str(f.t) && opt(f.r) && opt(f.n) && Number.isFinite(f.ts))));
    }
    if ([DISABLED_KEY, ALL_KEY, FAVIDX_KEY, TRANSCH_KEY, TRANSTL_KEY].includes(key)) {
      const value = JSON.parse(data);
      if (!obj(value)) return false;
      if (key === TRANSTL_KEY) return opt(value.lang) && opt(value.engine);
      return Object.values(value).every(v => key === FAVIDX_KEY ? Number.isInteger(v) && v >= 0 : typeof v === 'boolean');
    }
    if (key === SELF_KEY) {
      const names = str(data) && data.startsWith('[') ? JSON.parse(data) : data;
      return str(names) || (Array.isArray(names) && names.every(str));
    }
    if ([FSSET_KEY, POP_KEY].includes(key)) return obj(data);
    if (key === THEME_KEY) return THEMES.includes(data);
    if (key === COLUMN_KEY) return validColumn(data);
    if ([FSCHAT_KEY, ADBLOCK_KEY, ADHUD_KEY].includes(key)) return typeof data === 'boolean';
    if ([LANG_KEY, TRANSSKIP_KEY].includes(key)) return str(data);
    return true; // Önceki sürümlerin diğer tercihlerini koru.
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
        const keys = b && b.app === 'KickChatFeatures' && b.type === 'backup' && b.version === 1 &&
          b.data && typeof b.data === 'object' && !Array.isArray(b.data)
          ? Object.keys(b.data).filter(k => k.startsWith('kch_') && !BACKUP_SKIP.includes(k)) : [];
        let valid = false;
        try { valid = keys.length > 0 && keys.every(k => validBackupItem(k, b.data[k])); } catch (e) { /* bozuk JSON tercihi */ }
        if (!valid) { alert(tr('restoreBad')); return; }
        if (!confirm(tr('restoreAsk', { n: keys.length }))) return;
        flush();
        const failed = n => alert(tr('restoreFailed', { n, total: keys.length }));
        if (dirtySlugs.size) { failed(0); return; }
        restoring = true;
        let n = 0;
        try {
          for (const key of keys) {
            GM_setValue(key, b.data[key]);
            n++;
          }
        } catch (e) {
          console.warn('[KickChatFeatures] yedek yüklenemedi', e);
          failed(n);
          if (!n) { restoring = false; return; }
          // Kısmi yazmadan sonra eski önbellek yeni kayıtları ezmesin.
          location.reload();
          return;
        }
        alert(tr('restoreDone', { n }));
        location.reload();
      };
      rd.onerror = () => alert(tr('restoreBad'));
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

  // =====================================================================
  // [31] Tampermonkey menüsü
  // =====================================================================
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

    GM_registerMenuCommand(tr('menuDebug'), downloadDebug);

    GM_registerMenuCommand(tr('menuWipe'), () => {
      const slug = channelSlug();
      if (confirm(tr('confirmWipe', { slug }))) {
        wipeChannel(slug);
        closePanel();
      }
    });
  }

  // =====================================================================
  // [32] Başlatma ve zamanlayıcılar
  // =====================================================================
  function boot() {
    prepareFeatureTips();
    injectStyles();
    startObserver();
    bindUiEvents();
    registerMenu();
    try {
      GM_addValueChangeListener(LEADER_KEY, (key, oldValue, newValue, remote) => {
        if (!remote || !leader || restoring || hbSlug !== channelSlug()) return;
        const owner = readMap(LEADER_KEY)[hbSlug];
        if (!owner || owner.id === tabId || Date.now() - owner.ts >= LEADER_TTL_MS) return;
        leader = false;
        dbg('liderlik-devredildi', { kanal: hbSlug, yeniSekme: owner.id, gorunurluk: document.visibilityState });
        flush();
      });
      GM_addValueChangeListener(FAVIDX_KEY, (name, oldV, newV, remote) => { if (remote) favIdx = null; });
      GM_addValueChangeListener(TRANSCH_KEY, (name, oldV, newV, remote) => { if (remote) { const was = transOn; prefs.trans = readMap(TRANSCH_KEY); transRefresh(); if (was!==transOn) transSweep(); refreshTransPane(); } });
      GM_addValueChangeListener(TRANSSKIP_KEY, (name, oldV, newV, remote) => { if (remote) { transSkipRaw = String(newV || ''); transSweep(); refreshTransPane(); } });
      GM_addValueChangeListener(TRANSTL_KEY, (name, oldV, newV, remote) => {
        if (!remote) return;
        try { transCfg = normTransCfg(JSON.parse(newV)); } catch (e) { /* yoksay */ }
        transSweep(); refreshTransPane();
      });
      GM_addValueChangeListener(ALL_KEY, (name, oldV, newV, remote) => { if (remote) { prefs.all = readMap(ALL_KEY); refreshControlWindow(); } });
      GM_addValueChangeListener(LIVE_MODE_KEY, (name, oldV, newV, remote) => {
        if (remote) setLiveMode(newV, true);
      });
      GM_addValueChangeListener(LANG_KEY, (name, oldV, newV, remote) => { if (remote) setLanguage(newV, true); });
      GM_addValueChangeListener(THEME_KEY, (name, oldV, newV, remote) => { if (remote) applyTheme(newV); });
      GM_addValueChangeListener(COLUMN_KEY, (name, oldV, newV, remote) => { if (remote) selectColumn(newV, true); });
    } catch (e) { /* yoksay */ }
    window.addEventListener('beforeunload', () => { flush(); releaseLeader(); });
    window.addEventListener('pagehide', () => flush());
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

    // Tek zamanlayıcı: üst çubuk düğmesi her saniye, lider işareti iki saniyede bir
    let ticks = 0;
    setInterval(() => {
      ensureNavBtn();
      ensurePlayerBtn();
      mountDraft();
      paintHealth();
      maybeShowIntro();
      syncFeatureBubble();
      if (++ticks % 2 === 0) heartbeat();
    }, 1000);
    document.addEventListener('visibilitychange', () => {
      dbg('gorunurluk', { kanal: channelSlug(), durum: document.visibilityState, lider: leader });
      heartbeat();
    });

    ensureNavBtn();
    ensurePlayerBtn();
    mountDraft();
    heartbeat();

    // Sayfada zaten olan satırlar (giriş öncesi mesajlar kaydedilmez, bkz. isFresh)
    document.querySelectorAll(ROW_SEL).forEach((r) => dirtyRows.add(r));
    reconcile();
  }

  // document-start'ta çalışıyoruz (işçi kancası oynatıcıdan önce kurulsun); arayüz sayfa hazır olunca başlar
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
